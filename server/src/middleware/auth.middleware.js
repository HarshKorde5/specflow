import mongoose from "mongoose";

import User from "../models/User.js";
import AppError from "../utils/AppError.js";
import { verifyToken } from "../utils/jwt.js";


export const authenticate = async (req, res, next) => {
    try{
        const authHeader = req.headers.authorization;

        if(!authHeader || !authHeader.startsWith("Bearer ")){
            throw new AppError("Authentication required", 401);
        }

        const token = authHeader.split(" ")[1];

        if(!token){
            throw new AppError("Authentication required", 401);
        }


        let decoded;

        try{
            decoded = verifyToken(token);
        }catch{
            throw new AppError("Invalid or expired token", 401);
        }

        if(!mongoose.isObjectIdOrHexString(decoded.sub)){
            throw new AppError("Invalid or expired token", 401);
        }

        const user = await User.findById(decoded.sub);


        if(!user){
            throw new AppError("User no longer exists", 401);
        }


        req.user = user;

        next();
    }catch(error){
        next(error);
    }
};