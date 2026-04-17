import express from "express";
const app = express();

app.set("trust proxy",1);

import dotenv from "dotenv";
dotenv.config();
import cookieParser from "cookie-parser";
import { connectDatabase } from "./config/dbConfig.js";
import errorMiddleware from "./middlewares/errors.js";

import cors from "cors";

//Handle Uncaught Exceptions
process.on("uncaughtException", (err) => {
    console.log(`ERROR: ${err}`);
    console.log("Shutting down due to Uncaught Exceptions");
    process.exit(1);
})

dotenv.config({ path: "backend/config/config.env" });

//Connecting to database
connectDatabase();

app.use(
    express.json({
        limit: "10mb",
        verify: (req, res, buf) => {
        if (req.originalUrl === "/api/v1/payment/webhook") {
            req.rawBody = buf;
        }
        },
    })
);
app.use(cookieParser());

// If using CommonJS
// const cors = require("cors");

app.use(
cors({
    origin: "http://localhost:3000", // your React app
    credentials: true,
    // methods: ["GET", "POST", "PUT", "DELETE"],
})
);

// console.log(hello);

//Import all Routes
import productRoutes from "./routes/products.js";
import authRoutes from "./routes/auth.js";
import orderRoutes from "./routes/order.js";
import paymentRoutes from "./routes/payment.js"
// import cookieParser from "cookie-parser";
import chatRoutes from "./routes/chat.js";

app.use("/api/v1",productRoutes);
app.use("/api/v1", authRoutes);
app.use("/api/v1", orderRoutes);
app.use("/api/v1", paymentRoutes);
app.use("/api/chat", chatRoutes);

//Using error middleware
app.use(errorMiddleware);

const server = app.listen(process.env.PORT, () => {
    console.log(`Server started on PORT: ${process.env.PORT} in ${process.env.NODE_ENV} mode.`);
});

//Handle Unhandled Promise Rejections
process.on("unhandledRejection", (err) => {
    console.log(`ERROR: ${err}`);
    console.log("Shutting down server due to Unhandled Promise Rejection");
    server.close(() => {
        process.exit(1);
    });
})