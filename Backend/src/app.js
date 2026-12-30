import express from "express"
import cors from "cors"
import passport from "./utils/passport.js";

import cookieParser from "cookie-parser"
import userRouter from "./routes/user.routes.js"
import productRouter from "./routes/product.router.js"

import categoryRouter from "./routes/category.route.js"
import customerRouter from "./routes/customer.routes.js"
import cartRouter from "./routes/cart.route.js"
import customerOrder from "./routes/order.route.js"
import wishList from "./routes/wishlist.route.js"
import reviewORrating from "./routes/review.route.js"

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
app.use("/api/v1/product", productRouter)
app.use("/api/v1/customer", customerRouter)
app.use(passport.initialize());


app.use("/api/v1/categories", categoryRouter)
app.use("/api/v1/cart", cartRouter);
app.use("/api/v1/order",customerOrder)
app.use("/api/v1/wishlist",wishList)
app.use("/api/v1/review",reviewORrating)

export default app