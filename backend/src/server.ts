import app from "./app";
import dotenv from "dotenv"
dotenv.config()
import { prisma } from "./config/prisma";

const PORT = process.env.PORT || 8000
app.listen(PORT, ()=> {
    console.log(`Server is running at port: http:localhost:${PORT}`);
})