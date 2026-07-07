
 import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import contactRoutes from "./routes/contactRoutes.js";
dotenv.config()

let app = express();
app.use(cors())
 
app.use(express.json())

app.use("/api/contact",contactRoutes)
let PORT = process.env.PORT || 5000
app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})

