import { Request, Response, NextFunction } from "express";
import Container, { Service } from "typedi";
import { GradeService } from "../services/GradeService";
import {
  CreateGradeInterface,
  UpdateGradeInterface,
} from "../interfaces/GradeInterface";
import { RequestWithUser } from "src/interfaces/AuthInterface";

@Service()
export class GradeController {
  private gradeService = Container.get(GradeService);

  // Get all grades
  public async getAllGrades(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const grades = await this.gradeService.findAllGrades();
      res.status(200).json(grades);
    } catch (error) {
      next(error);
    }
  }

  // Get grade by ID
  public async getGradeById(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const gradeId = parseInt(req.params.id);
      const grade = await this.gradeService.findGradeById(gradeId);
      res.status(200).json(grade);
    } catch (error) {
      next(error);
    }
  }

  // Create new grade
  public async createGrade(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const gradeData: CreateGradeInterface = req.body;
      const newGrade = await this.gradeService.createGrade(gradeData);
      res.status(201).json(newGrade);
    } catch (error) {
      next(error);
    }
  }

  // Update grade by ID
  public async updateGrade(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const gradeId = parseInt(req.params.id);
      const gradeData: UpdateGradeInterface = req.body;
      const updatedGrade = await this.gradeService.updateGradeById(
        gradeId,
        gradeData
      );
      res.status(200).json(updatedGrade);
    } catch (error) {
      next(error);
    }
  }

  // Delete grade by ID
  public async deleteGrade(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const gradeId = parseInt(req.params.id);
      const deletedGrade = await this.gradeService.deleteGradeById(gradeId);
      res.status(200).json(deletedGrade);
    } catch (error) {
      next(error);
    }
  }

  // Get all grades for a specific user and title ID
  public async getGradesByUserAndTitle(
    req: RequestWithUser,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    console.log("request arrived");
    try {
      const userId = req.user?.userid;
      const titleId = parseInt(req.params.titleId);

      if (!userId) {
        console.log("no user id provided");
        res.status(500).json("login again please");
      } else {
        const grades = await this.gradeService.findGradesByUserAndTitle(
          userId,
          titleId
        );
        res.status(200).json(grades);
      }
    } catch (error) {
      next(error);
    }
  }
}
