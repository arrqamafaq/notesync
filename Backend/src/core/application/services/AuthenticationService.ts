import { IUserRepository } from "../abstraction/IRepository/IUserRepository.js";
import { IAuthenticationService } from "../abstraction/IServices/IAuthenticationService.js";
import { UserLoginRequest } from "../RrModels/User/Request/UserLoginRequest.js";
import { AuthResponse } from "../RrModels/User/Response/AuthResponse.js";
import  jwt  from "jsonwebtoken";

export class AuthenticationService implements IAuthenticationService{
    
    private readonly userRepository:IUserRepository;
    private readonly jwtExpiry: string;
    private readonly jwtSecret:string;

    constructor(userRepository:IUserRepository){
        this.userRepository=userRepository;
        this.jwtExpiry='24h';
        this.jwtSecret="secret";
        
    }


    async loginUser(loginRequest: UserLoginRequest): Promise<AuthResponse> {

        const user = await this.userRepository.getUserByEmail(loginRequest.email);
        if(!user){
            throw new Error("Email does not exist");
        }
        else if(loginRequest.password != user.password){
            throw new Error("Password invalid");
        }
        
        //gen token
        const token = jwt.sign({
            userId:user.id.toString(),
            email:user.email
            },
            this.jwtSecret,
            {expiresIn:this.jwtExpiry as any}
        );

        const response = new AuthResponse();
        response.token=token;
        response.user={
            id:user.id,
            email:user.email,
        }
        
        return response;
        
    }
    
    verifyToken(token: string):any {
        try{
            return jwt.verify(token,this.jwtSecret);
        }
        catch(error){
            throw new Error("Invalid or expired token");
        }
    }

}