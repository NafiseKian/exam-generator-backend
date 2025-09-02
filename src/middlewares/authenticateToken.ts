import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { HTTPException } from '../exceptions/HTTPException';
import { SessionTokenModel } from '../models/SessionToken';
import { RequestWithUser, DataStoredInToken } from '../interfaces/AuthInterface';
import { UserModel } from '../models/UserModel';

export const authenticateToken = async (req: RequestWithUser, res: Response, next: NextFunction) => 
{
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return next(new HTTPException(401, 'Access token missing'));
  }

  try {
    // Verify the token
    const decoded = jwt.verify(token, 'Access_Token') as DataStoredInToken;

    // Verify the token exists in the database (to check if it's a valid session)
    const session = await SessionTokenModel.findOne({ where: { access_token: token } });
    if (!session) {
      throw new HTTPException(401, 'Invalid or expired session');
    }

    // Fetch the user from the database
    const user = await UserModel.findOne({ where: { userid: decoded.user_id } });
    if (!user) {
      throw new HTTPException(404, 'User not found');
    }

    // Attach user information to the request object
    req.user = user;
    //console.log("User extracted from token:", req.user);

    next();
  } catch (err) {
    next(new HTTPException(403, 'Invalid or expired token'));
  }
};
