import dotenv from 'dotenv'

dotenv.config({
    path: 'config/.env.cloud'
});

const ACCESS_TOKEN = process.env.UPSTOX_ACCESS_TOKEN;

if (!ACCESS_TOKEN) {
    throw new Error('UPSTOX_ACCESS_TOKEN is missing in .env');
}

const BASE_URL = process.env.UPSTOX_BASE_URL;

export async function getHistoricalCandles(
    instrumentKey: string,
    fromDate: string,
    toDate: string
) {
    const encodedInstrumentKey = encodeURIComponent(instrumentKey);

    const url = `${BASE_URL}/historical-candle/${encodedInstrumentKey}/minutes/1/${toDate}/${fromDate}`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${ACCESS_TOKEN}`,
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            const error = await response.text();

            throw new Error(
                `Upstox API Error (${response.status}): ${error}`
            );
        }

        const result = await response.json();

        return result;

    } catch (error) {
        console.error('Failed to fetch historical candles:', error);
        throw error;
    }
}