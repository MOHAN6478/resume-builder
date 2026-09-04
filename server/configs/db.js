import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const mongodbURI = process.env.MONGODB_URI;

        if (!mongodbURI) {
            throw new Error("MONGODB_URI environment variable not set");
        }

        await mongoose.connect(mongodbURI, {
            dbName: "Resume-Builder",
            serverSelectionTimeoutMS: 10000,
        });

        console.log("Database connected successfully");
        
    } catch (error) {
        console.log("Error connecting to MONGODB:", error);
        process.exit(1);
    }
}

export default connectDB;