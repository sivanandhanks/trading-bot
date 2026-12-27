import express from 'express'
import dotenv from 'dotenv'
import logger from './config/logger.js';
import { getHistoricalCandles } from './upstox/index.js';

dotenv.config({
    path: 'config/.env.cloud'
});


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", async (req,res) => {
    const instrumentKey = 'NSE_EQ|INE002A01018';

    const fromDate = '2026-12-23';
    const toDate = '2026-12-24';
    const data = await getHistoricalCandles(
        instrumentKey,
        fromDate,
        toDate
    )
    logger.info(`Data from upstox: ${data.data.candles}`)
    res.send("Trading bot is server is running!");
})

app.listen(PORT, () => {
    logger.info(`Service started on port ${PORT}`)
})