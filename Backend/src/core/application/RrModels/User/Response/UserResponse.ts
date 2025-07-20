import { Types } from "mongoose";

export class UserResponse{
    public id!: Types.ObjectId;
    public name!: string;
    public email!: string;
    public createdAt!: Date;
    public updatedAt!: Date;
}