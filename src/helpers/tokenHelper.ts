import { sign, verify } from 'jsonwebtoken';
import { UserModel } from '../models/UserModel'; 
import { SessionTokenModel } from '../models/SessionToken'; 
import { HTTPException } from '../exceptions/HTTPException'; 

interface DataStoredInToken {
  user_id: number;
}

interface TokenData {
  access_token: string;
  refresh_token: string;
  expiresIn: number;
}

type UserInstance = UserModel;

/*
** The function receives a user object as a parameter. This is an instance of UserInstance, 
** which contains user details such as id, userName, etc.
** From this user object, it extracts the id to include it in the token's payload, 
*/

export const GenerateToken = (user: UserInstance): TokenData => {
  const DataStoredInToken: DataStoredInToken = { user_id: user.userid };
  const expiresIn: number = 60 * 180; 
  const access_token = sign(DataStoredInToken, 'Access_Token', { expiresIn });
  const refresh_token = sign(DataStoredInToken, 'Refresh_Token', { expiresIn: 2 * 60 * 60 }); // Refresh token expiration (2 hours) 

  return {
    access_token,
    refresh_token,
    expiresIn,
  };
};

export const CreateCookie = (tokenData: TokenData): string => {
  return `Access_Token=${tokenData.access_token}; Refresh_Token=${tokenData.refresh_token}; HttpOnly; Max-Age=${tokenData.expiresIn}`;
};
