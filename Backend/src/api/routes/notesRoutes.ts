import express from "express";
import { NotesController } from "../controllers/notesController.js";
import { NoteService } from "../../core/application/services/NoteService.js";
import { NoteRepository } from "../../external/persistence/repository/NoteRepository.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const notesRouter = express.Router();

const notesRepository = new NoteRepository();
const notesService = new NoteService(notesRepository);
const notesController = new NotesController(notesService);


notesRouter.get("/",authMiddleware,notesController.getUserNote);
notesRouter.post("/",authMiddleware,notesController.createNote);
notesRouter.put("/:noteId",authMiddleware,notesController.updateNoteById);
notesRouter.delete("/:noteId",authMiddleware,notesController.deleteNoteById);
notesRouter.get("/:noteId",authMiddleware,notesController.getNoteById);

export default notesRouter;