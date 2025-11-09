
import { Request, Response } from "express"
import * as AuthService from "../services/auth.service"

export const register = async(req:Request, res:Response)=> {
    try {
        const result = await AuthService.registerUser(req.body);
        res.status(201).json({ success: true, data: result });
    } catch (err:any) {
        console.error('Register error:', err);
        res.status(400).json({ success: false, message: err.message });
    }
};

export const login = async(req:Request, res:Response)=> {
    try {
        const {email, password} = req.body;
        const result = await AuthService.loginUser(email, password);
        res.status(200)
        .cookie("access_token", result.accessToken, {
            httpOnly:true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 15 * 60 * 1000
        })
        .cookie("refresh_token", result.refreshToken, {
            httpOnly:true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        .json({ success: true, data: result });
    } catch (err:any) {
        console.error('Login error:', err);
        res.status(400).json({ success: false, message: err.message });
    }
};

export const logout = async(req:Request, res:Response)=> {
    res.clearCookie("access_token");
    res.clearCookie("refresh_token");
    res.status(200).json({ success: true, message: "Logged out successfully" });
};
