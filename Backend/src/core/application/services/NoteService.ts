import { Types } from "mongoose";
import { Note } from "../../domain/entities/Note";
import { INoteService } from "../abstraction/IServices/INoteService";
import { NoteRequest } from "../RrModels/Note/Request/NoteRequest";
import { NoteUpdateRequest } from "../RrModels/Note/Request/NoteUpdateRequest";
import { NoteBasicResponse } from "../RrModels/Note/Response/NoteBasicResponse";
import { NoteResponse } from "../RrModels/Note/Response/NoteResponse";
import { INoteRepository } from "../abstraction/IRepository/INoteRepository";

export class NoteService implements INoteService{
   
    private readonly noteRepository:INoteRepository;
    constructor(noteRepository:INoteRepository){
        this.noteRepository=noteRepository;
    }

    async createNote(model: NoteRequest): Promise<Note> {

        //buisness -model
        return await this.noteRepository.createNote(model);
    }

    async updateNote(model: NoteUpdateRequest): Promise<Note> {
        return await this.noteRepository.updateNote(model);
    }

    async deleteNoteById(noteId:Types.ObjectId,userId:Types.ObjectId): Promise<boolean> {
        return await this.noteRepository.deleteNoteById(noteId,userId);
    }

    async getUserNotes(userId: Types.ObjectId): Promise<NoteBasicResponse[]> {
        return await this.noteRepository.getUserNotes(userId);
    }

    async getNoteById(noteId:Types.ObjectId,userId:Types.ObjectId): Promise<NoteResponse | null> {
        return await this.noteRepository.getNoteById(noteId,userId);
    }

}