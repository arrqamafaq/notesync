import { Types } from "mongoose";

export class AuthResponse{
    public token!: string;
    public user!: {
        id: Types.ObjectId;
        email: string;
    };
}