import { Types } from "mongoose";

export class NoteResponse{
    public id!:Types.ObjectId;
    public createdAt!:Date;
    public updatedAt!:Date;
    public title!: string;
    public content!: string;
}