import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

const app=express();

//Security headers
app.use(helmet());

// Frontend-backend communication
app.use(
    cors({
        origin: process.env.CLIENT_URL || "https://localhost:5173",
        credentials:true
    })
);

// Parse incomming JSON
app.use(express.json());

// Request logging
app.use(morgan("dev"));

// Health check
app.get("/api/health",(req,res)=>{
    res.status(200).json({
        success:true,
        message: "Shopsphere API is running"
    });
});

export default app;
