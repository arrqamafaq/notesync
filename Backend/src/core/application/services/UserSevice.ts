import { Types } from "mongoose";
import { User } from "../../domain/entities/User.js";
import { IUserRepository } from "../abstraction/IRepository/IUserRepository.js";
import { IUserService } from "../abstraction/IServices/IUserService.js";
import { UserRegisterRequest } from "../RrModels/User/Request/UserRegisterRequest.js";
import { UserUpdateRequest } from "../RrModels/User/Request/UserUpdateRequest.js";
import { UserBasicResponse } from "../RrModels/User/Response/UserBasicResponse.js";
import { UserResponse } from "../RrModels/User/Response/UserResponse.js";

export class UserService implements IUserService{

    //injecting userRepository
    private readonly userRepository:IUserRepository;

    constructor(userRepository:IUserRepository ){
        this.userRepository = userRepository;
    }
   
    
    //methods - functions
    async createUser(model: UserRegisterRequest): Promise<User> {
        
        const existingUser = await this.userRepository.getUserByEmail(model.email);
        
        if(existingUser){
            throw new Error("Email already taken! Use other Email");
        }
        
        const user = new User();
        user.email=model.email;
        user.password = model.password;
        user.name = model.email.substring(0,model.email.indexOf("@"));

        return await this.userRepository.createUser(user);
    }
    
    async getUserById(id: Types.ObjectId): Promise<UserResponse> {
        return await this.userRepository.getUserById(id);
    }

    async getAllUSers(): Promise<UserBasicResponse[]> {
        return await this.userRepository.getAllUsers();

    }
    async updateUserDetails(model: UserUpdateRequest): Promise<User> {
        throw new Error("Method not implemented.");
    }
   
}