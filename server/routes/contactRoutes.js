import express from "express"
import { sendContactEmail } from "../controllers/contactController.js"

let router = express.Router()

router.post('/',sendContactEmail)

export default router
