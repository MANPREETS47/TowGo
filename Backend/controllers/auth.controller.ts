import { Request, Response, NextFunction } from "express";
// import * as authService from "../services/auth.service";

export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // const user = await authService.authenticateUser(req.body);
        const user = req.body;
        res.status(200).json({ user });
    } catch (error) {
        next(error);
    }
};
