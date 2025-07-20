import { Request,Response,NextFunction } from "express";
import  jwt  from "jsonwebtoken";

interface JwtPayload {
    userId: string;
    email: string;
}

declare global{
namespace Express {
        interface Request {
            user?: JwtPayload;
        }
 }
}


export const authMiddleware = (req:Request,res:Response,next:NextFunction):void =>{
    try{
        const authHeader = req.header('authorization');

        if(!authHeader || !authHeader.startsWith('Bearer ')){
            res.status(401).json({message:"Access Denied!"});
            return;
        }

        const token = authHeader.substring(7);
        const jwtSecret = "secret";

        const decoded = jwt.verify(token,jwtSecret) as JwtPayload;

        req.user = {
        userId: decoded.userId,
        email: decoded.email
        }

        next();
    }

    catch(error:any){
        console.error('Auth middleware error:', error);
        res.status(401).json({ message: 'Invalid token.'});

    }
}