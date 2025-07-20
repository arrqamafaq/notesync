import { Types } from "mongoose";
import { IUserRepository } from "../../../core/application/abstraction/IRepository/IUserRepository.js";
import { UserUpdateRequest } from "../../../core/application/RrModels/User/Request/UserUpdateRequest.js";
import { UserBasicResponse } from "../../../core/application/RrModels/User/Response/UserBasicResponse.js";
import { UserResponse } from "../../../core/application/RrModels/User/Response/UserResponse.js";
import { UserWithPassResponse } from "../../../core/application/RrModels/User/Response/UserWithPassResponse.js";
import { User } from "../../../core/domain/entities/User.js";
import { UserModel } from "../schemas/UserSchema.js";

export class UserRepository implements IUserRepository{
   
    async createUser(model: User): Promise<User> {
     
        const createdUser = await UserModel.create(model);
        
        const user = new User();
        user.id = createdUser.id;
        user.email=createdUser.email;
        user.password=createdUser.password;
        user.name=createdUser.name;
        user.isActive = createdUser.isActive;
        user.createdAt = createdUser.createdAt;
        user.updatedAt = createdUser.updatedAt;

        return user;          
    }

    async getUserByEmail(email:string): Promise<UserWithPassResponse | null >{
        const userRes  = await UserModel.findOne({email});
       
        if(userRes){
            const user = new UserWithPassResponse();
            user.id = userRes.id;
            user.email = userRes.email;
            user.password = userRes.password;

            return user;
        }
        return null;
    }
    
    async getUserById(id: Types.ObjectId): Promise<UserResponse> {
        const userRes = await UserModel.findById(id);
        
        const user = new UserResponse();
        user.id=userRes!.id;
        user.email=userRes!.email;
        user.name = userRes!.name;
        user.createdAt = userRes!.createdAt;
        user.updatedAt = userRes!.updatedAt;

        return user;
    }

    async getAllUsers(): Promise<UserBasicResponse[]> {
         const list = await UserModel.find();
         
        let users:UserBasicResponse[]=[];
        list.forEach(userDoc=>{
            const user = new UserBasicResponse();
            user.id = userDoc.id;
            user.email = userDoc.email;
            user.name = userDoc.name;

            users.push(user);
        });

        return users;
    }


    async updateUserDetails(model: UserUpdateRequest): Promise<User> {
        throw new Error("Method not implemented.");
    }
    
}