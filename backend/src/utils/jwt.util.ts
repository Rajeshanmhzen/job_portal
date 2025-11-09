import jwt from "jsonwebtoken"


export const generateAccessToken = (userId:string) => {
    return jwt.sign({userId}, process.env.ACCESS_TOKEN_SECRET!,{expiresIn:"15m"});
};

export const generateRefreshToken = (userId:string) => {
    return jwt.sign({userId}, process.env.REFRESH_TOKEN_SECRET!, {expiresIn:"7d"});
};

export const verifyToken = (token:string, isrefresh=false)=> {
    return jwt.verify(token, isrefresh ? process.env.REFRESH_TOKEN_SECRET! : process.env.ACCESS_TOKEN_SECRET!);
};