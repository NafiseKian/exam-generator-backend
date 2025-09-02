import { Request, Response, NextFunction } from 'express';
import Container, { Service } from 'typedi';
import { AdminExamsService } from '../services/AdminExamService';

@Service()
export class AdminExamsController {
  private adminExamsService = Container.get(AdminExamsService);

  // Get all admin-exam records
  public async getAllAdminExams(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const records = await this.adminExamsService.findAllAdminExams();
      res.status(200).json(records);
    } catch (error) {
      next(error);
    }
  }

  // Get admin-exam record by ID
  public async getAdminExamById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const adminid = parseInt(req.params.adminid);
      const examid = parseInt(req.params.examid);
      const record = await this.adminExamsService.findAdminExamById(adminid, examid);
      res.status(200).json(record);
    } catch (error) {
      next(error);
    }
  }

  // Create a new admin-exam record
  public async createAdminExam(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { adminid, examid } = req.body; // Get adminid and examid from the body
      const newRecord = await this.adminExamsService.createAdminExam({ adminid, examid });
      res.status(201).json(newRecord);
    } catch (error) {
      next(error);
    }
  }

  // Delete an admin-exam record by IDs
  public async deleteAdminExam(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const adminid = parseInt(req.params.adminid);
      const examid = parseInt(req.params.examid);
      const deletedRecord = await this.adminExamsService.deleteAdminExam(adminid, examid);
      res.status(200).json(deletedRecord);
    } catch (error) {
      next(error);
    }
  }
}
