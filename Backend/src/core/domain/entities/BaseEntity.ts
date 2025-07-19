import {Types} from "mongoose";

export class BaseEntity{
    public id!:Types.ObjectId;
    public createdAt!:Date;
    public updatedAt!:Date;

}