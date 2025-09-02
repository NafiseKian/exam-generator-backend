import { Request } from 'express';
import { UserModel } from '../models/UserModel';

export interface DataStoredInToken {
  user_id: number;
}

export interface TokenData {
  access_token: string;
  refresh_token: string;
  expiresIn: number;
}

export interface RequestWithUser extends Request {
  [x: string]: any;
  user?: {
    userid: number;
    [key: string]: any; // Add other user properties if necessary
  };
}
