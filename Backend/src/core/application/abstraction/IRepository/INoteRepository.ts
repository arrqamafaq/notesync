import { Types } from "mongoose";
import { Note } from "../../../domain/entities/Note.js";
import { NoteUpdateRequest } from "../../RrModels/Note/Request/NoteUpdateRequest.js";
import { NoteBasicResponse } from "../../RrModels/Note/Response/NoteBasicResponse.js";
import { NoteRequest } from "../../RrModels/Note/Request/NoteRequest.js";
import { NoteResponse } from "../../RrModels/Note/Response/NoteResponse.js";

export interface INoteRepository{
    
    createNote(model:NoteRequest):Promise<Note>;

    updateNote(model:NoteUpdateRequest):Promise<Note>;

    deleteNoteById(noteId:Types.ObjectId,userId:Types.ObjectId):Promise<boolean>;

    getNoteById(noteId:Types.ObjectId,userId:Types.ObjectId):Promise<NoteResponse | null>;

    getUserNotes(userId:Types.ObjectId):Promise<NoteBasicResponse[]>

}