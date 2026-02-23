import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
    shortUrl:{
        type: String,
        required: true,
        unique: true
    },
    originalUrl:{
        type: String,
        required: true
    },
    clicks:{
        type: Number,
        default: 0
    }
})

export const Url = mongoose.model("Url", urlSchema);