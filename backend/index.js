import express from 'express';
import dotenv from 'dotenv';
import connectDb from './config/db.js';
import cors from "cors"
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.router.js';
dotenv.config();

const app = express();

const port = process.env.PORT || 5000;
app.use(express.json())
app.use(cors({
    origin:"htto://localhost/5173",
    credentials:true
}))
app.use(cookieParser())

app.use("/api/auth",authRouter)
app.listen(port,()=>{
    connectDb()
    console.log(`server started at : http://localhost:${port}`);
}) 