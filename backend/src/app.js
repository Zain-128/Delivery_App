import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import ErrorHandler from "./middlewares/ErrorHandler.js";
import appConstants from "./constant.js";
import userRouter from "./routes/user.route.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));



// Routes
app.use("/api/v1/user", userRouter);


app.use(ErrorHandler)
export default app;