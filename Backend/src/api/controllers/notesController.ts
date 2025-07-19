import { Request, Response } from 'express';

export async function getAllNote(req:Request,res:Response){
     await res.status(200).send("Notes Home Page");
}

export async function addNote(req:Request,res:Response){
    await res.status(201).send("Note created successfully")
}

export async function updateNoteById(req:Request,res:Response){
    await res.status(200).send("Notes updated successfully");
}

export async function deleteNoteById(req:Request,res:Response){
    await res.status(200).send("Note deleted successfully");
}