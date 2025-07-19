import mongoose from "mongoose"

export const connectDB = async()=>{
    try{
        const mongoUri = process.env.MONGO_URI;
         if (!mongoUri) {
            throw new Error("MONGO_URI environment variable is not defined");
        }
        await mongoose.connect(mongoUri!);
        console.log("DB connection successful");
    }
    catch(error){
        console.error("Error DB connection failed",error);
        process.exit(1);
    }
}