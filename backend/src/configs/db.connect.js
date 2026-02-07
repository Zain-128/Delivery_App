import mongoose from "mongoose";
import appConstants from "../constant.js";
export const ConnectToMongo = async () => {
    try {
        await mongoose
            .connect(appConstants.MONGO_URI);
        console.log("MongoDB connected");
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}