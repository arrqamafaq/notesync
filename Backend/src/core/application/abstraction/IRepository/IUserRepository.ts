import { Types } from "mongoose";
import { User } from "../../../domain/entities/User.js";
import { UserUpdateRequest } from "../../RrModels/User/Request/UserUpdateRequest.js";
import { UserBasicResponse } from "../../RrModels/User/Response/UserBasicResponse.js";
import { UserResponse } from "../../RrModels/User/Response/UserResponse.js";
import { UserWithPassResponse } from "../../RrModels/User/Response/UserWithPassResponse.js";


export interface IUserRepository{

    createUser(model:User):Promise<User> 

    getUserById(id:Types.ObjectId):Promise<UserResponse>

    getUserByEmail(email:string): Promise<UserWithPassResponse | null >

    getAllUsers():Promise<UserBasicResponse[]>

    updateUserDetails(model:UserUpdateRequest):Promise<User>

}