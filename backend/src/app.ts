import express from "express"
import cors from "cors"
import helmet from "helmet";
import cookieParser from "cookie-parser";
import router from "./routes";

const app = express();

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

const corsOptions = {
    origin: "http://localhost:5173",
    credentials:true,
    exposeHeaders: ['Access-Control-Allow-Credentials'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}
app.use(cors(corsOptions));

app.use("/api/v1", router);

export default app;