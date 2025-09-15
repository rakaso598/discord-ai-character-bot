import mongoose from 'mongoose';
import { z } from 'zod';

// Zod schemas for validation
export const CharacterSchema = z.object({
  name: z.string().min(1).max(50),
  personality: z.string().min(1).max(500),
  appearance: z.string().min(1).max(500),
  memory: z.array(z.string()).default([]),
  figures: z.array(z.string()).default([]),
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date())
});

export const UserDataSchema = z.object({
  userId: z.string(),
  characters: z.array(CharacterSchema).default([]),
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date())
});

export type Character = z.infer<typeof CharacterSchema>;
export type UserData = z.infer<typeof UserDataSchema>;

// Mongoose schemas
const characterMongooseSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 50 },
  personality: { type: String, required: true, maxlength: 500 },
  appearance: { type: String, required: true, maxlength: 500 },
  memory: [{ type: String }],
  figures: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const userDataMongooseSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  characters: [characterMongooseSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export const UserModel = mongoose.model('User', userDataMongooseSchema);
