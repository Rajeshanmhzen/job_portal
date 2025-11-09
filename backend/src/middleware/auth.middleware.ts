import { NextFunction, Request, Response } from "express";
import jwt, {JwtPayload} from "jsonwebtoken"

export interface Authrequest extends Request {
    userId?:string;
};

interface myJwtpayload extends JwtPayload {
    userId:string;
};

export const authenticate = (req:Authrequest, res:Response, next:NextFunction) =>{

    const token = req.headers.authorization?.split("")[1];
    if(!token) {
        return res.status(401).json({
            error:true,
            message:"NO token found",
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!) as JwtPayload;
        req.userId = decoded.userId;
    } catch {
        return res.status(403).json({
            error:true,
            message:"INvalid or expired token"
        });
    }
};