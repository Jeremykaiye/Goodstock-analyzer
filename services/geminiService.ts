
import { GoogleGenAI, Type } from "@google/genai";
import type { Market, StockAnalysis } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        stockName: { type: Type.STRING, description: "The full name of the company." },
        ticker: { type: Type.STRING, description: "The stock ticker symbol analyzed." },
        exchange: { type: Type.STRING, description: "The stock exchange where the stock is listed (e.g., NASDAQ, Nigerian Stock Exchange)." },
        currentPrice: { type: Type.STRING, description: "A realistic current price for the stock, formatted with currency (e.g., '$150.25' or '₦1,200.50')." },
        priceChange: { type: Type.STRING, description: "A realistic price change for the day, formatted with currency and percentage (e.g., '+$1.50 (1.01%)' or '-₦5.00 (-0.41%)')." },
        fiftyTwoWeekHigh: { type: Type.STRING, description: "The 52-week high price, formatted with currency." },
        fiftyTwoWeekLow: { type: Type.STRING, description: "The 52-week low price, formatted with currency." },
        tradingVolume: { type: Type.STRING, description: "Today's trading volume, formatted with abbreviations (e.g., '1.25M', '500k')." },
        openingPrice: { type: Type.NUMBER, description: "A realistic opening price for the day as a number, used for calculating price changes." },
        pros: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of 3-5 concise bullet points highlighting the positive aspects and potential upsides of investing in this stock."
        },
        cons: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of 3-5 concise bullet points highlighting the negative aspects and potential risks of investing in this stock."
        },
        verdict: {
            type: Type.STRING,
            description: "A single, clear investment verdict from the following options: 'Strong Buy', 'Buy', 'Hold', 'Sell', 'Strong Sell'."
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
            description: "An array of 30 data points representing plausible historical stock prices for the last 30 days."
        }
    },
    required: [
        "stockName", "ticker", "exchange", "currentPrice", "priceChange",
        "fiftyTwoWeekHigh", "fiftyTwoWeekLow", "tradingVolume", "openingPrice", "pros", "cons",
        "verdict", "verdictReasoning", "historicalData"
    ]
};

export const analyzeStock = async (ticker: string, market: Market): Promise<StockAnalysis> => {
    const marketName = market === 'US' ? 'US (e.g., NASDAQ, NYSE)' : 'Nigerian (NGX)';

    const prompt = `
        Act as an expert financial analyst.
        Analyze the stock with the ticker "${ticker}" on the ${marketName} stock exchange.
        Provide a comprehensive and balanced analysis covering both potential upsides (pros) and downsides (cons).
        Based on your analysis, provide a clear investment verdict.
        Generate plausible, realistic-looking data for current price, trading volume, opening price, and historical trends.
        The opening price should be close to the current price.
        Return the analysis in the specified JSON format.
    `;
    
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
        const analysisResult = JSON.parse(jsonText) as StockAnalysis;
        
        // Ensure historical data is sorted
        analysisResult.historicalData.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

        return analysisResult;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get analysis from Gemini API.");
    }
};
