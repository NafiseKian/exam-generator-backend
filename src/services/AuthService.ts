import Container, { Service } from 'typedi';
//import { EmailService } from './EmailService';
import { UserModel } from '../models/UserModel'; 
import { SessionTokenModel } from '../models/SessionToken'; 
import { HTTPException } from '../exceptions/HTTPException';
import { GenerateToken, CreateCookie } from '../helpers/tokenHelper'; 
import { CreateUserInterface, logInUserInterface } from '../interfaces/UserInterface';
import { sign, verify } from 'jsonwebtoken';

type UserInstance = UserModel;

@Service()
export class AuthService {

  //private emailService = Container.get(EmailService); 

  // Sign Up a new user
  public async signUp(userData: CreateUserInterface): Promise<UserInstance> 
  {
    console.log("AuthService :: Sign up is called ");
    const findUsername = await UserModel.findOne({ where: { username: userData.username } });

    if (findUsername) throw new HTTPException(409, 'This username already exists!');

    const createUserData = await UserModel.create({
      ...userData
    });

    return createUserData;
  }

  // Log in and return access and refresh tokens
  public async logIn(userData: logInUserInterface): Promise<{ access_token: string; refresh_token: string; findUser: UserInstance }> {
    const findUser = await UserModel.findOne({ where: { username: userData.userName } });
    if (!findUser) throw new HTTPException(409, 'This Username Does Not Exist!');

    // Since you're not hashing passwords, direct comparison
    if (findUser.password !== userData.password) {
      throw new HTTPException(409, 'Password is Incorrect!');
    }

    const tokenData = GenerateToken(findUser);
    await this.storeSessionToken(findUser.userid, tokenData); 

    return { access_token: tokenData.access_token, refresh_token: tokenData.refresh_token, findUser };
  }

  // Store session token (both access and refresh tokens)
  private async storeSessionToken(user_id: number , tokenData: { access_token: string, refresh_token: string, expiresIn: number }): Promise<void> {
    const [token, created] = await SessionTokenModel.findOrCreate({
      where: { user_id },
      defaults: {
        user_id,
        access_token: tokenData.access_token,
        refresh_token: tokenData.refresh_token,
        issued_at: new Date(),
        expires_at: new Date(Date.now() + tokenData.expiresIn * 1000),
      },
    });

    if (!created) {
      await token.update({
        access_token: tokenData.access_token,
        refresh_token: tokenData.refresh_token,
        issued_at: new Date(),
        expires_at: new Date(Date.now() + tokenData.expiresIn * 1000),
      });
    }
  }

  // Reauthorize using refresh token
  public async reAuth(refreshToken: string): Promise<{ access_token: string; refresh_token: string; findUser: UserInstance }> {
    const decoded = verify(refreshToken, 'Refresh_Token') as { user_id: number };
    const session = await SessionTokenModel.findOne({ where: { refresh_token: refreshToken } });

    if (!session) throw new HTTPException(401, 'Invalid or expired session');

    const findUser = await UserModel.findOne({ where: { userid: session.user_id } });
    if (!findUser) throw new HTTPException(409, 'User Does Not Exist!');

    const tokenData = GenerateToken(findUser);
    await session.update({
      access_token: tokenData.access_token,
      refresh_token: tokenData.refresh_token,
      issued_at: new Date(),
      expires_at: new Date(Date.now() + tokenData.expiresIn * 1000),
    });

    return { access_token: tokenData.access_token, refresh_token: tokenData.refresh_token, findUser };
  }

  public async logOut(userData: { userName: string }): Promise<void> {
    // Find the user by their username
    const findUser = await UserModel.findOne({ where: { username: userData.userName } });

    if (!findUser) {
      throw new HTTPException(409, 'This Username Does Not Exist!');
    }

    // Remove session token for the user (logout)
    await SessionTokenModel.destroy({ where: { user_id: findUser.userid } });
  }

}
