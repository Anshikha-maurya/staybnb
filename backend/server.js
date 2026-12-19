import express from "express";
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
// import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db.js";
import router from "./src/router/userRouter.js";
const app = express();
app.use((req, res, next) => {
    console.log("Request Origin:", req.headers.origin);
    next();
});
app.use(cors({
    origin: [
        // "http://localhost:5173",
        "https://staybnb-frontend-u813.onrender.com"
    ],
    credentials: true
}));
app.use(express.json());
// app.use(bodyParser.json());
app.use(cookieParser());
app.use("/app",router);
const PORT=process.env.PORT||6000;
connectDB();
app.listen(PORT,()=>{
    console.log(`Port is listening on ${PORT}`);
})