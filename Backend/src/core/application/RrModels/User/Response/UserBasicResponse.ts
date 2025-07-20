import { Types } from "mongoose";

export class UserBasicResponse{
    public id!: Types.ObjectId;
    public name!: string;
    public email!: string;
}