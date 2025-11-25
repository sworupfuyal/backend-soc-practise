import { z } from "zod";

export const UserSchema = z.object({
  id: z.string(),
  username: z.string(),
  name: z.string(),
  email: z.string().email(),
  age: z.number().min(0).optional(),
});

export type User = z.infer<typeof UserSchema>;

export type UserDocument = User & {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
};
