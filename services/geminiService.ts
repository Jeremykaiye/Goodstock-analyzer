
import { GoogleGenAI, Type } from "@google/genai";
import type { Market, InvestmentAnalysis, AssetType } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        assetType: { type: Type.STRING, description: "The type of asset analyzed (Stock, Gold, Land, Crypto, Mutual Fund)." },
        investmentName: { type: Type.STRING, description: "The full name of the investment (e.g., Apple Inc., Bitcoin, Gold Spot, Ikeja Lagos Real Estate, Vanguard 500 Index Fund)." },
        symbol: { type: Type.STRING, description: "The symbol or identifier for the asset (e.g., AAPL, BTC, XAU, IKE-LAG, VOO)." },
        market: { type: Type.STRING, description: "The market or exchange where the asset is traded or located (e.g., NASDAQ, Crypto Market, Nigerian Real Estate, NYSE Arca)." },
        currentPrice: { type: Type.STRING, description: "A realistic current price, formatted with currency if applicable (e.g., '$150.25', '₦1,200.50', '$65,000'). Omit for assets like land." },
        priceChange: { type: Type.STRING, description: "A realistic price change for the day, formatted with currency and percentage. Omit for assets without daily price changes like land." },
        keyMetrics: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    value: { type: Type.STRING }
                },
                required: ["title", "value"]
            },
            description: "An array of 2-4 key metrics relevant to the asset type. For stocks: Market Cap, P/E Ratio. For Crypto: Market Cap, Circulating Supply. For Gold: Price per Ounce. For Land: Avg. Price per Sqm. For Mutual Funds: Expense Ratio, AUM."
        },
        pros: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of 3-5 concise bullet points highlighting the positive aspects and potential upsides of this investment."
        },
        cons: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of 3-5 concise bullet points highlighting the negative aspects and potential risks of this investment."
        },
        verdict: {
            type: Type.STRING,
            description: "A single, clear investment verdict from the following options: 'Strong Buy', 'Buy', 'Hold', 'Sell', 'Strong Sell', or 'Speculative' for high-risk assets."
        },
        verdictReasoning: {
            type: Type.STRING,
            description: "A 2-3 sentence paragraph explaining the reasoning behind the verdict."
        },
        historicalData: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    date: { type: Type.STRING, description: "Date in 'YYYY-MM-DD' format." },
                    price: { type: Type.NUMBER, description: "The closing price for that date." }
                },
                required: ["date", "price"]
            },
            description: "An array of 30 data points representing plausible historical prices for the last 30 days. Omit for assets without daily price history like land."
        },
        prediction: {
            type: Type.OBJECT,
            properties: {
                timeframe: { type: Type.STRING, description: "The time frame for the prediction, consistently '3-6 Months'." },
                outlook: { type: Type.STRING, description: "The predictive outlook for the investment. Options: 'Bullish', 'Bearish', 'Neutral', 'Volatile'." },
                reasoning: { type: Type.STRING, description: "A detailed 2-4 sentence reasoning for the predictive outlook, considering market trends, economic factors, and asset-specific news." }
            },
            description: "A premium predictive analysis for the next 3-6 months. Omit for assets without clear predictive factors like 'Land'."
        },
    },
    required: [
        "assetType", "investmentName", "symbol", "market", "keyMetrics", "pros", "cons",
        "verdict", "verdictReasoning"
    ]
};

const generatePrompt = (investment: string, assetType: AssetType, market: Market | null): string => {
    let prompt = `Act as an expert financial analyst. Analyze the following investment:
    - Investment: "${investment}"
    - Asset Type: "${assetType}"
    `;

    if (assetType === 'Stock' && market) {
        const marketName = market === 'US' ? 'US (e.g., NASDAQ, NYSE)' : 'Nigerian (NGX)';
        prompt += `- Market: "${marketName}"\n`;
    }

    prompt += `Provide a comprehensive and balanced analysis covering both potential upsides (pros) and downsides (cons).
    Based on your analysis, provide a clear investment verdict.
    Generate plausible, realistic-looking data for all fields in the JSON schema.
    For the 'keyMetrics', provide metrics that are most relevant to the specified asset type.
    
    Finally, provide a premium predictive analysis for the next 3-6 months.
    This prediction should include a clear outlook (Bullish, Bearish, Neutral, Volatile) and detailed reasoning.
    Consider macroeconomic trends, potential regulatory changes, and asset-specific catalysts.

    If the asset type does not have daily price history or clear predictive factors (like 'Land'), omit the 'historicalData', 'currentPrice', 'priceChange', and 'prediction' fields.
    Return the analysis in the specified JSON format.`;

    return prompt;
};


export const analyzeInvestment = async (investment: string, assetType: AssetType, market: Market | null): Promise<InvestmentAnalysis> => {
    const prompt = generatePrompt(investment, assetType, market);
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.5,
            },
        });

        const jsonText = response.text.trim();
        const analysisResult = JSON.parse(jsonText) as InvestmentAnalysis;
        
        if (analysisResult.historicalData) {
            analysisResult.historicalData.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        }

        return analysisResult;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get analysis from Gemini API.");
    }
};
