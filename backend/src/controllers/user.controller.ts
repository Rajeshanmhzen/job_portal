import { Response } from "express";
import { Authrequest } from "../middleware/auth.middleware";
import * as UserService from "../services/user.service"

export const getUser = async(req:Authrequest, res:Response)=> {
    try {
        const user = await UserService.getUserById(req.params.id);
        res.json((user));
    } catch (err:any) {
        res.status(404).json({message:err.message}) 
    }
};

export const updateUser = async(req:Authrequest, res:Response)=> {
    try {    
        const user = await UserService.updateUser(req.userId!, req.body);
        res.status(200).json(user);
    } catch (err:any) {
        res.status(400).json({message:err.message})
    }
};

export const deleteUser = async(req:Authrequest, res:Response)=> {
    try {
        const user = await UserService.deleteUser(req.userId!);
        res.status(200).json(user);
    } catch (err:any) {
        res.status(400).json({message:err.message})
    }
};