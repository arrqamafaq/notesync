import { Types } from "mongoose"
import { User } from "../../../domain/entities/User.js"
import { UserRegisterRequest } from "../../RrModels/User/Request/UserRegisterRequest.js"
import { UserUpdateRequest } from "../../RrModels/User/Request/UserUpdateRequest.js"
import { UserBasicResponse } from "../../RrModels/User/Response/UserBasicResponse.js"
import { UserResponse } from "../../RrModels/User/Response/UserResponse.js"

export interface IUserService{

    createUser(user:UserRegisterRequest):Promise<User> 
    
    getUserById(id:Types.ObjectId):Promise<UserResponse>

    getAllUSers():Promise<UserBasicResponse[]>

    updateUserDetails(model:UserUpdateRequest):Promise<User>

}