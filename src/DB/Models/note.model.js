import mongoose, { Schema } from "mongoose";

const noteSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      validate: {
        validator: function (value) {
          return value !== value.toUpperCase();
        },
        message: "Title must not be entirely uppercase",
      },
    },
    content: { type: String, required: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
);

// noteSchema.virtual("noteCreator", {
//   ref: "User",
//   localField: "userId",
//   foreignField: "_id",
//   justOne: true,
// });
// noteSchema.set("toObject", { virtuals: true });
// noteSchema.set("toJSON", { virtuals: true });
export const NoteModel = mongoose.model("Note", noteSchema);
