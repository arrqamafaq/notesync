import { UserLoginRequest } from "../../RrModels/User/Request/UserLoginRequest.js";
import { AuthResponse } from "../../RrModels/User/Response/AuthResponse.js";

export interface IAuthenticationService{

    loginUser(loginRequest:UserLoginRequest):Promise<AuthResponse>
    verifyToken(token:string):any;

}