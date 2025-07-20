import  mongoose, { Schema, Types }  from "mongoose";
import { Note } from "../../../core/domain/entities/Note.js";

const NoteSchema = new mongoose.Schema<Note>(
{
    title:{
        type:String,
        required:true,
        trim:true
    },
    content:{
        type:String,
        required:true,
        trim:true,
    },
    userId:{
        type:Schema.Types.ObjectId,
        required:true,
        ref:'User'
    }
},{ timestamps:true }
);

export const NoteModel = mongoose.model<Note>('Note',NoteSchema);