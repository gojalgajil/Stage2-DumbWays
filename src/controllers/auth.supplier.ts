import { Request, Response } from "express";
import { registerSupplier, loginSupplier } from "../services/auth.supplier";
import { loginSchema, registerSchema } from "../validation/auth.supplier";

export async function handleRegisterSupplier(req: Request, res: Response) {
    try {
        const {error} = registerSchema.validate(req.body);
        if (error) {
            res.status(400).json({message: error.message});
            return;
        }

        const {name, address, phone, email, password} = req.body;
        const user = await registerSupplier(name, address, phone,email, password);
        res.status(201).json({ message : "User Registered", user});
    } catch (err: any){
        res.status(400).json({message: err.message});
    }
}

export async function handleLoginSupplier(req: Request, res: Response){
    try {
        const {error} = loginSchema.validate(req.body);
        if (error) {
            res.status(400).json({message: error.message});
            return;
        }

        const {email, password} = req.body;
        const result = await loginSupplier(email, password);
        res.json({ message : "Login success", ...result});
    } catch (err: any){
        res.status(400).json({message: err.message});
    }
}