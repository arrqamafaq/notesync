import express from "express";
import { addNote, deleteNoteById, getAllNote, updateNoteById } from "../controllers/notesController.js";

const notesRouter = express.Router();

notesRouter.get("/",getAllNote);
notesRouter.post("/",addNote);
notesRouter.put("/id",updateNoteById);
notesRouter.delete("/id",deleteNoteById);

export default notesRouter;