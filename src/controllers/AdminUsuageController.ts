import { Request, Response, NextFunction } from 'express';
import Container, { Service } from 'typedi';
import { AdminUsuageService } from '../services/AdminUsuageService';

@Service()
export class AdminUsuageController {
  private adminUsuageService = Container.get(AdminUsuageService);

  // Get all admin-usage records
  public async getAllAdminUsuage(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const records = await this.adminUsuageService.findAllAdminUsuage();
      res.status(200).json(records);
    } catch (error) {
      next(error);
    }
  }

  // Get admin-usage record by IDs
  public async getAdminUsuageByIds(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const adminid = parseInt(req.params.adminid);
      const examid = parseInt(req.params.examid);
      const record = await this.adminUsuageService.findAdminUsuageByIds(adminid, examid);
      res.status(200).json(record);
    } catch (error) {
      next(error);
    }
  }


  // Delete admin-usage record by IDs
  public async deleteAdminUsuage(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const adminid = parseInt(req.params.adminid);
      const examid = parseInt(req.params.examid);
      const deletedRecord = await this.adminUsuageService.deleteAdminUsuage(adminid, examid);
      res.status(200).json(deletedRecord);
    } catch (error) {
      next(error);
    }
  }
}
