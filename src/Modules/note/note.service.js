import mongoose, { isObjectIdOrHexString } from "mongoose";
import {
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
} from "../../common/utils/response/error.response.js";
import { noteRepo } from "../../DB/Repository/index.js";

//1
export const createSingleNote = async (id, note) => {
  let { title, content } = note;
  const createdNote = await noteRepo.create({
    title: title,
    content: content,
    userId: id,
  });
  return createdNote;
};
//2
export const updateNote = async (id, note, noteId) => {
  //find the desired note by id to be updated
  const existingNote = await noteRepo.findById({ _id: noteId });
  //check if note is exist
  if (!existingNote) {
    NotFoundException({ message: "Note not found" });
  }
  //checking if the loggedin user has ownership to update note
  if (existingNote.userId.toString() !== id) {
    UnauthorizedException({
      message: "You are not authorized to update , only the creator can!",
    });
  }
  const updateNote = await noteRepo.findByIdAndUpdate(
    { _id: noteId },
    {
      title: note.title,
      content: note.content,
    },

    {
      populate: {
        path: "userId",
        select: "name email",
      },
    },
  );

  return updateNote;
};
//3
export const replaceNote = async (id, note, noteId) => {
  //find the desired note by id to be updated
  const existingNote = await noteRepo.findById({ _id: noteId });
  //check if note is exist
  if (!existingNote) {
    NotFoundException({ message: "Note not found" });
  }
  //checking if the loggedin user has ownership to update note
  if (existingNote.userId.toString() !== id) {
    UnauthorizedException({
      message: "You are not authorized to update , only the creator can!",
    });
  }
  const replacedNote = noteRepo.findOneAndReplace({ _id: noteId }, note);
  return replacedNote;
};
//4
export const updateTitle = async (id, userId, title) => {
  const result = await noteRepo.updateMany(
    {
      _id: new mongoose.Types.ObjectId(id),
      userId: new mongoose.Types.ObjectId(userId),
    },
    { $set: { title } },
  );

  if (result.matchedCount === 0) {
    throw new BadRequestException({
      message: "Note not found or you are not authorized!",
    });
  }

  return result;
};
//5
export const deleteNote = async (id, noteId) => {
  //find the desired note by id to be updated
  const desiredNote = await noteRepo.findById({ _id: noteId });
  // check if note is exist
  if (!desiredNote) {
    NotFoundException({ message: "Note not found" });
  }
  // checking if the loggedin user has ownership to update note
  if (desiredNote.userId.toString() !== id) {
    UnauthorizedException({
      message: "You are not authorized to delete , only the creator can!",
    });
  }
  const result = await noteRepo.deleteOne({ _id: noteId });
  return { result, desiredNote };
};
//6
export const getPaginatedNotes = async (userId, page = 1, limit = 5) => {
  const pageNumber = parseInt(page);
  const limitNumber = parseInt(limit);

  const skip = (pageNumber - 1) * limitNumber;

  const notes = await noteRepo.find(
    { userId: new mongoose.Types.ObjectId(userId) },
    null,
    {
      sort: { created_at: -1 },
      skip,
      limit: limitNumber,
    },
  );

  const totalNotes = await noteRepo.countDocuments({
    userId: new mongoose.Types.ObjectId(userId),
  });
  const totalPages = Math.ceil(totalNotes / limitNumber);

  return {
    notes,
    page: pageNumber,
    limit: limitNumber,
    totalPages,
    totalNotes,
  };
};
//7
export const getNoteById = async (userId, id) => {
  //find the desired note by id to be fetched
  const note = await noteRepo.findById(id);
  //check if note is exist
  if (note.id !== id) {
    NotFoundException({ message: "Note not found" });
  }

  if (note.userId.toString() !== userId) {
    UnauthorizedException({
      message:
        "You are not authorized to get this note , only the creator can!",
    });
  }
  return note;
};
//8
export const getNoteByFilter = async (content) => {
  const note = await noteRepo.find({ content: content });
  return note;
};
//9
export const getAllNotes = async (userId) => {
  const notes = await noteRepo.find(
    { userId: userId },
    { userId: 1, title: 1, createdAt: 1 },
    {
      populate: {
        path: "userId",
        select: " email",
      },
    },
  );

  if (notes.length === 0) {
    NotFoundException({ message: "This user has no notes yet!" });
  }
  return notes;
};
//10
export const getNotesWithUserInfo = async (userId, title) => {
  const pipeline = [
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: "$user",
    },
  ];

  if (title) {
    pipeline.push({
      $match: {
        title: { $regex: title, $options: "i" },
      },
    });
  }

  pipeline.push({
    $project: {
      title: 1,
      content: 1,
      "user.name": 1,
      "user.email": 1,
    },
  });

  const notes = await noteRepo.aggregate(pipeline);

  return notes;
};
//11
export const deleteAllNotesForUser = async (userId) => {
  const result = await noteRepo.deleteMany({
    userId: new mongoose.Types.ObjectId(userId),
  });

  if (result.deletedCount === 0) {
    throw new NotFoundException({
      message: "No notes found to delete",
    });
  }

  return result;
};
