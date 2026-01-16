import express from "express";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

export const adminMiddleware = (req,res ,next) =>{
    const token = req.headers.authorization?.split("")[1];

    if(!token) {
        return res.status(401).json({
            message: "Please provide a token to access this resource"
        });
    }

    try {
        const decode = jwt.verify(token, process.env.SHANEKRUPA_SECRET);
    
    if(decode.role !== admin || decode.role !== "superadmin" || decode.role !== "manager"){
        return res.status(403).json({
            message: "You do not have permission to access this resource"
        });
    }
    req.admin = decode;
    next();
    }catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        }); 
    }
}