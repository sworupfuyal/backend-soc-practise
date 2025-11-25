import { z } from "zod";

export const CreateUserDto = z.object({
  id: z.string(),
  username: z.string(),
  name: z.string(),
  email: z.email(),
  age: z.number().min(0).optional(),
});

export type CreateUserDtoType = z.infer<typeof CreateUserDto>;

export const UpdateUserDto = z.object({
  username: z.string(),
  name: z.string(),
  email: z.email(),
  age: z.number().min(0).optional(),
});

export type UpdateUserDtoType = z.infer<typeof UpdateUserDto>;
