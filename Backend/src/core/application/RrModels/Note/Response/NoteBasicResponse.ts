import { Types } from "mongoose";

export class NoteBasicResponse{
    public id!:Types.ObjectId;
    public title!: string;
    public content!: string;
}