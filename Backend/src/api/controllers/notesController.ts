import { Request, Response } from 'express';
import { INoteService } from '../../core/application/abstraction/IServices/INoteService.js';
import { Types } from 'mongoose';
import { UserService } from '../../core/application/services/UserSevice.js';
import { Console } from 'console';
import { NoteRequest } from '../../core/application/RrModels/Note/Request/NoteRequest.js';
import { NoteUpdateRequest } from '../../core/application/RrModels/Note/Request/NoteUpdateRequest.js';

export class NotesController{
    
    private readonly noteService:INoteService;
    constructor(noteService:INoteService){
        this.noteService=noteService;
    }

    createNote = async (req:Request,res:Response):Promise<void> =>{
        try{            
            //extract user from verified token
            const userId =req.user?.userId;

            //validate if format
            if(!userId || !Types.ObjectId.isValid(userId)){
                res.status(400).json({error:"Invalid or missing userId"});
                return;
            }

            console.log("Request Body",req.body);

            const noteRequest:NoteRequest = {
                ...req.body,
                userId:new Types.ObjectId(userId)
            };

            const createdNote = await this.noteService.createNote(noteRequest);

            res.status(201).json({message:"Note created successfully",data:createdNote});
        }

        catch(error:any){
            console.log("Error in createNote",error);
            res.status(500).json({ message: error.message || "Server error" });
        }
    }

    deleteNoteById = async(req:Request,res:Response):Promise<void> =>{
        try{

            //extract
            const userId = req.user?.userId;
            const noteId = req.params.noteId;

            //val
            if(!userId || !Types.ObjectId.isValid(userId) || !Types.ObjectId.isValid(noteId) ){
                res.status(400).json({error:"Invalid Id or Access Denied"});
                return;
            }

            const deleted = await this.noteService.deleteNoteById(new Types.ObjectId(noteId),new Types.ObjectId(userId));
            res.status(200).json({message:"Deleted successfully"})

        }
        catch(error:any){
            console.log("Error in deleteNote",error);
            res.status(500).json({ message: error.message || "Server error" });
        }
    }


    updateNoteById= async(req:Request,res:Response) =>{
    
        try{

            //extract
            const userId = req.user?.userId;
            const noteId = req.params.noteId;

            //val
            if(!userId || !noteId || !Types.ObjectId.isValid(userId) || !Types.ObjectId.isValid(noteId)){
                res.status(400).json({error:"Invalid Id or Access Denied"});
                return;
            }

            const noteUpdateRequest:NoteUpdateRequest={
                ...req.body,
                id:noteId,
                userId:userId
            };

            const updatedNote = await this.noteService.updateNote(noteUpdateRequest);

            res.status(200).send({message:"Notes updated successfully",data:updatedNote});
        }
        catch(error:any){
            console.log("Error in deleteNote",error);
            res.status(500).json({ message: error.message || "Server error" });
        }
    }


     getUserNote = async (req:Request,res:Response):Promise<void> =>{
        try{
            console.log("Request Body ",req.body);

            //extract user from token
            const userId =req.user?.userId;

            //val
            if(!userId || !Types.ObjectId.isValid(userId)){
                res.status(200).json({error:"Invalid or missing user Id"});
                return;
            }

            const userObjectId = new Types.ObjectId(userId);

            const notes = await this.noteService.getUserNotes(userObjectId);
            res.status(200).json({data:notes});
        }
        catch(error:any){
            console.log("Error in getUserNotes",error);
            res.status(400).json({message:error.message});
        }
    }


    getNoteById = async (req:Request,res:Response):Promise<void> =>{

        try{
            
            //extract
            const userId = req.user?.userId;
            const noteId = req.params.noteId;

            //validate
            if(!userId || !Types.ObjectId.isValid(userId) || !Types.ObjectId.isValid(noteId) ){
                res.status(400).json({error:"Invalid id"});
                return;
            }

            const userObjectId = new Types.ObjectId(userId);
            const noteObjectId = new Types.ObjectId(noteId);

            const note = await this.noteService.getNoteById(noteObjectId,userObjectId);
            if(!note){
                res.status(400).json({message:"Access denied or no note found"});
            }
            res.status(200).json({data:note});
        }
        catch(error:any){
            console.log("Error in getNoteById",error);
            res.status(400).json({message:error.message});
        }
    } 


}


