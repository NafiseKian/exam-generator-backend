import { Request, Response, NextFunction } from 'express';
import Container, { Service } from 'typedi';
import { TitleService } from '../services/TitleService';
import { CreateTitleInterface, UpdateTitleInterface } from '../interfaces/TitleInterface';
import { RequestWithUser } from 'src/interfaces/AuthInterface';

@Service()
export class TitleController
 {

  // Get all titles
  public async getAllTitles(req: RequestWithUser, res: Response, next: NextFunction): Promise<void> 
  {
    console.log("get all titles is called for user : ",req.user?.username);
    const titleService = Container.get(TitleService);
    console.log(Container.has(TitleService));
    try {
      const titles = await titleService.findAllTitles();
      res.status(200).json(titles);
    } 
    catch (error) 
    {
      console.log("error is ",error);
      next(error);
    }
  }

  // Get title by ID
  public async getTitleById(req: Request, res: Response, next: NextFunction): Promise<void> 
  {
    const titleService = Container.get(TitleService);

    try {
      const titleId = parseInt(req.params.id);
      const title = await titleService.findTitleById(titleId);
      res.status(200).json(title);
    } catch (error) {
      next(error);
    }
  }

  // Create new title
  public async createTitle(req: RequestWithUser, res: Response, next: NextFunction): Promise<void> 
  {
    const titleService = Container.get(TitleService);
    try {
      console.log("User in request:", req.user);

      if (!req.user) {
        throw new Error("User is not authenticated.");
      }

      const titleData: CreateTitleInterface = req.body;
      const newTitle = await titleService.createTitle(titleData);
      res.status(201).json(newTitle);
    } catch (error) {
      next(error);
    }
  }

  // Update title by ID
  public async updateTitle(req: Request, res: Response, next: NextFunction): Promise<void> 
  {
    const titleService = Container.get(TitleService);
    try {
      const titleId = parseInt(req.params.id);
      const titleData: UpdateTitleInterface = req.body;
      const updatedTitle = await titleService.updateTitleById(titleId, titleData);
      res.status(200).json(updatedTitle);
    } catch (error) {
      next(error);
    }
  }

  // Delete title by ID
  public async deleteTitle(req: Request, res: Response, next: NextFunction): Promise<void> 
  {
    const titleService = Container.get(TitleService);
    try {
      const titleId = parseInt(req.params.id);
      const deletedTitle = await titleService.deleteTitleById(titleId);
      res.status(200).json(deletedTitle);
    } catch (error) {
      next(error);
    }
  }
}
