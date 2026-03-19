import { Schema } from 'mongoose';

export const TaskSchema = new Schema(
  {
    title: String,
    description: String,

    status: {
      type: String,
      enum: ['todo', 'in-progress', 'done'],
      default: 'todo',
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },

    boardId: {
      type: Schema.Types.ObjectId,
      ref: 'Board',
    },
  },
  { timestamps: true },
);