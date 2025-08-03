import { Types } from "mongoose";
import { INoteRepository } from "../../../core/application/abstraction/IRepository/INoteRepository.js";
import { NoteRequest } from "../../../core/application/RrModels/Note/Request/NoteRequest.js";
import { NoteUpdateRequest } from "../../../core/application/RrModels/Note/Request/NoteUpdateRequest.js";
import { NoteBasicResponse } from "../../../core/application/RrModels/Note/Response/NoteBasicResponse.js";
import { Note } from "../../../core/domain/entities/Note.js";
import { NoteModel } from "../schemas/NoteSchema.js";
import { NoteResponse } from "../../../core/application/RrModels/Note/Response/NoteResponse.js";

export class NoteRepository implements INoteRepository{

    async createNote(model: Note): Promise<Note> {
        
        const createdNote = await NoteModel.create(model);

        const note = new Note();
        note.id = createdNote.id; 
        note.title=createdNote.title;
        note.content = createdNote.content;
        note.createdAt = createdNote.createdAt;
        note.userId = createdNote.userId;

        return createdNote;

    }

    async updateNote(model: NoteUpdateRequest): Promise<Note> {

        const {id,...updateFields} = model;

        const updatedNote = await NoteModel.findOneAndUpdate(
            {_id:model.id,userId:model.userId},
            {$set:updateFields},
            {new:true}
        );

        if(!updatedNote){
            throw new Error(`Note with id: ${id} not found`);
        }

        return updatedNote;
    }

    async deleteNoteById(noteId:Types.ObjectId,userId:Types.ObjectId): Promise<boolean> {

        const res = await NoteModel.findOneAndDelete({_id:noteId,userId:userId});
        if(!res){
            throw new Error(`Note with id: ${noteId} not found or access denied`);
        }
        return true;
    }

    async getNoteById(noteId:Types.ObjectId,userId:Types.ObjectId):Promise<NoteResponse | null >{
        const noteRes = await NoteModel.findOne({_id:noteId,userId:userId});

        if(noteRes){
            const note = new NoteResponse();
            note.id=noteRes.id;
            note.title = noteRes.title;
            note.content = noteRes.content;
            note.createdAt = noteRes.createdAt;
            note.updatedAt = noteRes.updatedAt;
            return note;
        }
        return null;
    }

    async getUserNotes(userId: Types.ObjectId): Promise<NoteBasicResponse[]> {

        const notesRes = await NoteModel.find({userId:userId});

        let notes:NoteBasicResponse[]=[];
        notesRes.forEach(item =>{
            
            const note = new NoteBasicResponse();
            note.id=item.id;
            note.title=item.title;
            note.content = item.content;

            notes.push(note);
        });
        
        return notes;
    }

}