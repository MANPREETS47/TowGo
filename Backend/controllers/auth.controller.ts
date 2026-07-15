import { Request, Response, NextFunction } from "express";
import * as authService from "../services/auth.service";
import { UserModel } from "../models/user.models";

export const signup = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const phoneNumber = req.body.phoneNumber;
        const user = await UserModel.findOne({ phoneNumber });
        if (user) {
            return res.status(400).json({ message: "Phone number already linked with an user" });
        }
    } catch (error) {
        next(error);
    }
};
