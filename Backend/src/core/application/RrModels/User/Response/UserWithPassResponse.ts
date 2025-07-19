import { Types } from "mongoose";

export class UserWithPassResponse{
    public id!: Types.ObjectId;
    public password!: string;
    public email!: string;
}