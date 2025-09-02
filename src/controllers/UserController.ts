import { Request, Response, NextFunction } from 'express';
import Container, { Service } from 'typedi';
import { UserService } from '../services/UserService';
import { CreateUserInterface, UpdateUserInterface } from '../interfaces/UserInterface';
import { HTTPException } from '../exceptions/HTTPException';

@Service()
export class UserController {
  private userService = Container.get(UserService);

  // Get all users
  public async getAllUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const users = await this.userService.findAllUsers();
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  }

  // Get user by ID
  public async getUserById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = parseInt(req.params.id);
      const user = await this.userService.findUserById(userId);
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  }

  // Create new user
  public async createUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userData: CreateUserInterface = req.body;
      const newUser = await this.userService.createUser(userData);
      res.status(201).json(newUser);
    } catch (error) {
      next(error);
    }
  }

  // Update user by ID
  public async updateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = parseInt(req.params.id);
      const userData: UpdateUserInterface = req.body;
      const updatedUser = await this.userService.updateUserById(userId, userData);
      res.status(200).json(updatedUser);
    } catch (error) {
      next(error);
    }
  }

  // Delete user by ID
  public async deleteUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = parseInt(req.params.id);
      const deletedUser = await this.userService.deleteUserById(userId);
      res.status(200).json(deletedUser);
    } catch (error) {
      next(error);
    }
  }
}
