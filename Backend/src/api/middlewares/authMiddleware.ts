import { Request,Response,NextFunction } from "express";
import  jwt  from "jsonwebtoken";

declare global{
namespace Express {
        interface Request {
            user?: {
                userId: string;
                email: string;
            };
        }
 }
}

export const authMiddleware = (req:Request,res:Response,next:NextFunction):void =>{
    try{
        const authHeader = req.header('authorization');

        if(!authHeader || !authHeader.startsWith('Bearer ')){
            res.status(401).json("Access Denied! No token provided or invalid token format.");
            return;
        }

        const token = authHeader.substring(7);
        const jwtSecret = "Hello";

        const decoded = jwt.verify(token,jwtSecret) as any;
        req.user = {
        userId: decoded.userId,
        email: decoded.email
        }
        next();
    }
    catch(error:any){
        console.error('Auth middleware error:', error);
        res.status(401).json({ message: 'Invalid token.' });
    }
}