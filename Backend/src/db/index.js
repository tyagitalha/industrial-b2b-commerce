import mongoose from "mongoose"

const connectDB = async () => {
    try {
        const connectionDb = await mongoose.connect(process.env.MONGODB_URL)
        console.log(`MongoDB conneccted || DB HOST :${connectionDb.connection.host}`);

    } catch (error) {
        console.log('mongoDB connection failed',error);
        process.exit(1)
    }
}

export default connectDB