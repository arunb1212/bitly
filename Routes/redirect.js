import router from "express";
import { createUrl,redirectUrl } from "../Controllers/urlctrl.js";

const redirectRouter = router();

redirectRouter.post("/",createUrl)    
redirectRouter.get("/:shortUrl",redirectUrl)

export default redirectRouter
