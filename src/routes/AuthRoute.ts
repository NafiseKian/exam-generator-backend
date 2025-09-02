import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { Container } from 'typedi';

export class AuthRoute {
  public path = '/auth';
  public router = Router();
  private authController = Container.get(AuthController);

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.post(`/signup`, this.authController.signUp);   
    this.router.post(`/login`, this.authController.logIn);      
    this.router.post(`/reauth`, this.authController.reAuth);   
    this.router.post('/logout' , this.authController.logOut);
  }
}
