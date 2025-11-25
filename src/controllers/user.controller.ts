import { Request, Response } from 'express';
import { userService } from '../services/user.service';
import { createUserSchema } from '../dtos/user.dto';

export const userController = {
  createUser: (req: Request, res: Response) => {
    // Validate request body
    const validation = createUserSchema.safeParse(req.body);
    if (!validation.success) {
        return res.status(400).json({ error: validation.error.issues });

    }
    const dto = validation.data;

    const result = userService.createUser(dto);

    if (result instanceof Error) {
      return res.status(409).json({ error: result.message });
    }

    res.status(201).json(result);
  },

  getUsers: (req: Request, res: Response) => {
    const users = userService.getAllUsers();
    res.json(users);
  },
};
