import dotenv from "dotenv";
dotenv.config();
const appConstants = Object.freeze({
    MONGO_URI: process.env.MONGO_URL || "",
    PORT: process.env.PORT || 3000,
    JWT_SECRET: process.env.JWT_SECRET || "",
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1h",
    LIMIT: process.env.LIMIT || "16kb",
});

export default appConstants;