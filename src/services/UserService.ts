import { Service } from 'typedi';
import { UserModel } from '../models/UserModel';
import { HTTPException } from '../exceptions/HTTPException';
import { CreateUserInterface, UpdateUserInterface } from '../interfaces/UserInterface';

@Service()
export class UserService {
  // Find all users
  public async findAllUsers(): Promise<UserModel[]> {
    return await UserModel.findAll({
      attributes: ['userid', 'username', 'role', 'created_at'],
    });
  }

  // Find all admins
  public async getAllAdmins(): Promise<UserModel[]> {
    return await UserModel.findAll({
      where: { role: 'admin' }, // Filter users by role
      attributes: ['userid', 'username'], // Only select necessary fields
    });
  }

  // Find user by ID
  public async findUserById(userId: number): Promise<UserModel> {
    const user = await UserModel.findByPk(userId);
    if (!user) throw new HTTPException(404, 'User Not Found');
    return user;
  }

  // Create a new user
  public async createUser(userData: CreateUserInterface): Promise<UserModel> {
    const existingUser = await UserModel.findOne({ where: { username: userData.username } });
    if (existingUser) throw new HTTPException(409, `User with username ${userData.username} already exists`);

    return await UserModel.create(userData);
  }

  // Update user by ID
  public async updateUserById(userId: number, userData: UpdateUserInterface): Promise<UserModel> {
    const user = await UserModel.findByPk(userId);
    if (!user) throw new HTTPException(404, 'User Not Found');

    await UserModel.update(userData, { where: { userid: userId } });

    const updatedUser = await UserModel.findByPk(userId);
    if (!updatedUser) throw new HTTPException(404, 'User Not Found After Update');

    return updatedUser;
  }

  // Delete user by ID
  public async deleteUserById(userId: number): Promise<UserModel> {
    const user = await UserModel.findByPk(userId);
    if (!user) throw new HTTPException(404, 'User Not Found');

    await UserModel.destroy({ where: { userid: userId } });
    return user;
  }
}
