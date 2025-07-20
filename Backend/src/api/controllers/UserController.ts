import { error } from "console";
import { IUserService } from "../../core/application/abstraction/IServices/IUserService.js";
import { UserRegisterRequest } from "../../core/application/RrModels/User/Request/UserRegisterRequest.js";
import { Request, Response } from 'express';
import {Types} from "mongoose"

export class UserController{
    private readonly userService:IUserService;
    constructor(userService:IUserService){
        this.userService=userService;
    }

    //arrow function (for bind- to work with this??)
    createUser = async(req:Request,res:Response):Promise<void> =>{
        try{
            console.log('Request body:', req.body); // Debug log
            const userRequest:UserRegisterRequest = req.body;
            
            // Validate request
            if (!userRequest.email || !userRequest.password) {
                res.status(400).json({ message: 'Email and password are required' });
                return;
            }

            const user  = await this.userService.createUser(userRequest);
           
            res.status(201).json(user);
        }
        catch(error:any){
            console.error('Error in createUser:', error); // Debug log
            res.status(400).json({message:error.message});
        }
    }

    getAllUsers = async(req:Request,res:Response):Promise<void> =>{
        try{
            console.log('Request body:', req.body); // Debug log
            const users = await this.userService.getAllUSers();
            res.status(200).json(users);  
        }
        catch(error:any){
            console.error('Error in createUser:', error); // Debug log
            res.status(400).json({message:error.message});
        }
    }

    getUserById = async(req:Request,res:Response):Promise<void> =>{
        try{
            console.log('Request body:', req.body); // Debug log

            //extract
            const userId = req.user?.userId;
            if(!userId || !Types.ObjectId.isValid(userId)){
                res.status(500).json({message:"Invalid Id or Access denied "});
                return;
            }
            const user = await this.userService.getUserById(new Types.ObjectId(userId));
            res.status(200).json(user);  
        }
        catch(error:any){
            console.error('Error in createUser:', error); // Debug log
            res.status(400).json({message:error.message});
        }
    }
}