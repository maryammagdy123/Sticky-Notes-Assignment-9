import { NoteModel, UserModel } from "../Models/index.js";
import { DBRepository } from "./db.repository.js";

export const userRepo = new DBRepository(UserModel);
export const noteRepo = new DBRepository(NoteModel);
