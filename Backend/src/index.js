
import dotenv from "./utils/utils.js";
import app from "./app.js"
import connectDB from "./db/index.js";





connectDB()
    .then(() => {
        app.listen(process.env.PORT || 8000)
        console.log(`server are running PORT : ${process.env.PORT}`);
    })
    .catch((error) => {
        console.log("mongoDB connection failed", error);

    })



