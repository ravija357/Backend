import { z } from 'zod';

// DTO for creating a user and validation schema
export const createUserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});

export type CreateUserDto = z.infer<typeof createUserSchema>;
