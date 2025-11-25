import { User } from '../types/user.types';
import { userRepository } from '../repositories/user.repository';
import { CreateUserDto } from '../dtos/user.dto';
import { v4 as uuidv4 } from 'uuid';

export const userService = {
  createUser: (dto: CreateUserDto): User | Error => {
    // Check for duplicate email
    if (userRepository.findByEmail(dto.email)) {
      return new Error('User with this email already exists');
    }

    const newUser: User = {
      id: uuidv4(),
      name: dto.name,
      email: dto.email,
    };

    return userRepository.create(newUser);
  },
  getAllUsers: (): User[] => userRepository.findAll(),
};
