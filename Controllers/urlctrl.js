import { Url } from "../Models/Url.js";
import { nanoid } from "nanoid";


export const createUrl = async (req, res) => {
    const {originalUrl} = req.body;
    if(!originalUrl){
        return res.status(400).json({message:"Original URL is required"});
    }
    const shortUrl = nanoid(8);
    const url=await Url.create({originalUrl,shortUrl});
    console.log(url)
     return res.status(201).json({url});
}


// redirect to original url


export const redirectUrl = async (req, res) => {
    const {shortUrl} = req.params;
    const url = await Url.findOne({shortUrl})
    if(!url){
        return res.status(404).json({message:"URL not found"});
    }
    url.clicks++;
    await url.save();
    return res.redirect(url.originalUrl);
}