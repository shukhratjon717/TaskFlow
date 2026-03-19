import { Schema } from 'mongoose';

export const BoardSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true },
);