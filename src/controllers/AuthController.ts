import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/AuthService';
import { Container, Service } from 'typedi';

@Service() 
export class AuthController {
  private authService = Container.get(AuthService);

  // Sign Up Controller
  public signUp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await this.authService.signUp(req.body);
      res.status(201).json({ message: 'User created successfully', user });
    } catch (error) {
      next(error);
    }
  };

  // Log In Controller
  public logIn = async (req: Request, res: Response, next: NextFunction) => {
    try {
    
      console.log("AuthController :: login is called ");
      const { userName, password } = req.body;
      const { access_token, refresh_token, findUser } = await this.authService.logIn({ userName, password });

      res.status(200).json({ access_token, refresh_token, user: findUser });
    } catch (error) {
      next(error);
    }
  };

  // Re-Authorize Controller 
  public reAuth = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { refreshToken } = req.body;
      const { access_token, refresh_token, findUser } = await this.authService.reAuth(refreshToken);

      res.status(200).json({ access_token, refresh_token, user: findUser });
    } catch (error) {
      next(error);
    }
  };

  public logOut = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userName } = req.body;  
      await this.authService.logOut({ userName });

      res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
      next(error); 
    }
  };

 

  
}
