import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
export async function connectDB(req,res){
    try {
            mongoose.connect(process.env.MONGO_URI)
    } catch (error) {
       console.log("config/debugger.js/connectDB()-->",error); 
    }
};
