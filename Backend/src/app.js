import express from "express"
import cors from "cors"
import passport from "./utils/passport.js";

import cookieParser from "cookie-parser"
import userRouter from "./routes/user.routes.js"
import productRouter from "./routes/product.router.js"

import categoryRouter from "./routes/category.route.js"

const app = express();

app.use(
    cors({
        origin: process.env.CORS_ORIGIN,
        credentials: true,
    })
);
console.log("CORS ORIGIN:", process.env.CORS_ORIGIN);

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ limit: "16kb", extended: true }));
app.use(cookieParser());


app.use("/api/v1/users", userRouter)
app.use("/api/v1/product",productRouter )
app.use(passport.initialize());


app.use("/api/v1/categories",categoryRouter)

export default app