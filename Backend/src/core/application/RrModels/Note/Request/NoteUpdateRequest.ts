import { Types } from "mongoose";

export class NoteUpdateRequest{
    public id!:Types.ObjectId;
    public title!: string;
    public content!: string;
    public userId!:Types.ObjectId;
}