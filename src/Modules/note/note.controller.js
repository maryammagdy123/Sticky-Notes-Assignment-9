import { Router } from "express";
import {
  createSingleNote,
  deleteAllNotesForUser,
  deleteNote,
  getAllNotes,
  getNoteByFilter,
  getNoteById,
  getNotesWithUserInfo,
  getPaginatedNotes,
  replaceNote,
  updateNote,
  updateTitle,
} from "./note.service.js";

import { middleware, successResponse } from "../../common/utils/index.js";
const router = Router();
//9 Get notes with user info
router.get("/notes-with-user", middleware, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const notes = await getAllNotes(userId);
    return successResponse({
      res,
      status: 201,
      message: "Notes fethed successfully",
      data: { notes },
    });
  } catch (error) {
    next(error);
  }
});
//10 get notes with user info using aggregation
router.get("/aggregate", middleware, async (req, res, next) => {
  try {
    const { title } = req.query;
    const userId = req.user.id;

    const notes = await getNotesWithUserInfo(userId, title);

    return successResponse({
      res,
      status: 200,
      data: notes,
    });
  } catch (error) {
    next(error);
  }
});
//1 - Create a note
router.post("/", middleware, async (req, res, next) => {
  try {
    const userId = req.user.id;
    let data = req.body;
    const note = await createSingleNote(userId, data);
    return successResponse({
      res,
      status: 201,
      message: "Note created successfully",
      data: { note },
    });
  } catch (error) {
    next(error);
  }
});

//4 - Update all titles
router.patch("/all", middleware, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const title = req.body.title;
    const updated = await updateTitle(userId, title);
    return successResponse({
      res,
      status: 200,
      message: "Titles updated successfully",
      data: { updated },
    });
  } catch (error) {
    next(error);
  }
});

//6 - Paginate & sort notes (fixed route with query)
router.get("/paginate-sort", middleware, async (req, res, next) => {
  try {
    const { page = 1, limit = 5 } = req.query;
    const userId = req.user.id;

    const data = await getPaginatedNotes(userId, Number(page), Number(limit));

    return successResponse({
      res,
      status: 200,
      message: "Paginated notes fetched successfully",
      data,
    });
  } catch (error) {
    next(error);
  }
});
//8 -Get note by title(fixed with query)
router.get("/note-by-content", middleware, async (req, res, next) => {
  try {
    const { content } = req.query;
    const userId = req.user.id;
    const note = await getNoteByFilter(content);
    return successResponse({
      res,
      status: 200,
      message: "Note fetched successfully",
      data: { note },
    });
  } catch (error) {
    next(error);
  }
});
//3 - Replace a note (dynamic route)
router.put("/replace/:noteId", middleware, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { noteId } = req.params;
    const data = req.body;
    const updatedNote = await replaceNote(userId, data, noteId);

    return successResponse({
      res,
      status: 200,
      message: "Note replaced successfully!",
      data: { note: updatedNote },
    });
  } catch (error) {
    next(error);
  }
});

//2 - Update a single note (dynamic route)
router.patch("/:noteId", middleware, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { noteId } = req.params;
    const data = req.body;
    const updatedNote = await updateNote(userId, data, noteId);

    return successResponse({
      res,
      status: 200,
      message: "Note updated successfully!",
      data: { note: updatedNote },
    });
  } catch (error) {
    next(error);
  }
});

//7 - Get a note by ID (dynamic route)
router.get("/:noteId", middleware, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { noteId } = req.params;
    const note = await getNoteById(userId, noteId);
    return successResponse({
      res,
      status: 200,
      message: "Note fetched successfully",
      data: { note },
    });
  } catch (error) {
    next(error);
  }
});
//11- Delet all user notes
router.delete("/", middleware, async (req, res, next) => {
  try {
    const userId = req.user.id;

    const result = await deleteAllNotesForUser(userId);

    return successResponse({
      res,
      status: 200,
      message: "All notes deleted successfully",
      data: { result: { deletedNotesCount: result.deletedCount } },
    });
  } catch (error) {
    next(error);
  }
});
//5 - Delete a note (dynamic route)
router.delete("/:noteId", middleware, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { noteId } = req.params;
    const { result, desiredNote } = await deleteNote(userId, noteId);

    return successResponse({
      res,
      status: 200,
      message: "Note deleted successfully!",
      data: { result, note: desiredNote },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
