import { IAuthenticationService } from "../../core/application/abstraction/IServices/IAuthenticationService.js";
import { Request,Response } from "express";
import { UserLoginRequest } from "../../core/application/RrModels/User/Request/UserLoginRequest.js";


export class AuthController{

    private readonly authService:IAuthenticationService;
    constructor(authService:IAuthenticationService){
        this.authService=authService;
    }

    loginUser = async (req:Request,res:Response):Promise<void> =>{
        try{

        const loginRequest:UserLoginRequest = req.body;
        
        if(!loginRequest.email.trim() || !loginRequest.password.trim()){
            res.status(400).json({message:"Email and password are required"});
            return;
        }

        const authResponse = await this.authService.loginUser(loginRequest);

        res.status(200).json({message:"Login successful",data:authResponse});
        }
        catch(error:any){
            console.error('Error in loginUser:', error);
            res.status(401).json({ message: error.message });
        }
    }
}