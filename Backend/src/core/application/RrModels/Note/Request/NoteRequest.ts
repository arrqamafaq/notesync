import { Types } from "mongoose";

export class NoteRequest{
        public title!: string;
        public content!: string;
        public userId!:Types.ObjectId;
}