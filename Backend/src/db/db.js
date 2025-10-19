import mongoose from "mongoose";
import config from "../config/config.js";

const connectDB = async () => {
    await mongoose.connect(`${config.MONGODB_URI}/js-code-reviewer`)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((error) => {
        console.error("Error connecting to MongoDB:", error);
    });
} 

export default connectDB;