import { Types } from "mongoose";

export class UserUpdateRequest{
    public id!: Types.ObjectId;
    public name!: string;
    public updatedAt!: Date;
}