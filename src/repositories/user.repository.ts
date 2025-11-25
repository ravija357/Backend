import { User } from '../types/user.types';

let users: User[] = [];

export const userRepository = {
  findAll: (): User[] => users,
  findByEmail: (email: string): User | undefined => users.find(u => u.email === email),
  create: (user: User): User => {
    users.push(user);
    return user;
  },
};
