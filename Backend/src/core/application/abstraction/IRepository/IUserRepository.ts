import { User } from "../../../domain/entities/User.js";
import { UserUpdateRequest } from "../../RrModels/User/Request/UserUpdateRequest.js";
import { UserBasicResponse } from "../../RrModels/User/Response/UserBasicResponse.js";
import { UserResponse } from "../../RrModels/User/Response/UserResponse.js";


export interface IUserRepository{

    createUser(model:User):Promise<User> 

    getUserById(id:string):Promise<UserResponse>

    getUserByEmail(email:string): Promise<UserBasicResponse | null >

    getAllUsers():Promise<UserBasicResponse[]>

    updateUserDetails(model:UserUpdateRequest):Promise<User>

}