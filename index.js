import express from "express";
import mongoose from "mongoose";
import redirectRouter from "./Routes/redirect.js";
const app = express();
const port = 8000;
app.use(express.json());
const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/bitly");
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log(error);
    }
}
connectDB();

app.use("/api",redirectRouter)
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});