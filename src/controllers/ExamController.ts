import { Request, Response, NextFunction } from 'express';
import Container, { Service } from 'typedi';
import { ExamService } from '../services/ExamService';
import { UserService } from '../services/UserService';
import { CreateExamInterface, UpdateExamInterface } from '../interfaces/ExamInterface';
import { RequestWithUser } from 'src/interfaces/AuthInterface';
import { AdminUsuageService } from '../services/AdminUsuageService';
import { UserModel } from '../models/UserModel';
import { AdminExamsService } from '../services/AdminExamService';
import { AdminExamsAttributes } from '../models/AdminExams';

@Service()
export class ExamController {


  public async getAllExams(req: Request, res: Response, next: NextFunction): Promise<void> 
  {
    const examService = Container.get(ExamService);
    try {
      const exams = await examService.findAllExams();
      res.status(200).json(exams);
    } catch (error) {
      next(error);
    }
  }

 
  public async getExamById(req: Request, res: Response, next: NextFunction): Promise<void> 
  {
    console.log("get exam is called ");
    const examService = Container.get(ExamService);
    try {
      const examId = parseInt(req.params.id);
      const exam = await examService.findExamById(examId);
      console.log("exam found");
      res.status(200).json(exam);
    } catch (error) {
      next(error);
    }
  }

 
  public async createExam(req: Request, res: Response, next: NextFunction): Promise<void> 
  {
    const examService = Container.get(ExamService);
    try {
      const examData: CreateExamInterface = req.body;
      const newExam = await examService.createExam(examData);
      res.status(201).json(newExam);
    } catch (error) {
      next(error);
    }
  }

 
  public async updateExam(req: Request, res: Response, next: NextFunction): Promise<void> 
  {
    const examService = Container.get(ExamService);

    try {
      const examId = parseInt(req.params.id);
      const examData: UpdateExamInterface = req.body;
      const updatedExam = await examService.updateExamById(examId, examData);
      res.status(200).json(updatedExam);
    } catch (error) {
      next(error);
    }
  }

 
  public async deleteExam(req: RequestWithUser, res: Response, next: NextFunction): Promise<void>
  {
    console.log("delete exam is called");
    const examService = Container.get(ExamService);

    try {
      const examId = parseInt(req.params.id);
      console.log("exam id is",examId);
      const deletedExam = await examService.deleteExamById(examId);
      res.status(200).json(deletedExam);
    } catch (error) {
      next(error);
    }
  }
  
  public async generateExam(req: RequestWithUser, res: Response, next: NextFunction): Promise<void> 
  {
    const examService = Container.get(ExamService);
    const adminExamsService = Container.get(AdminExamsService);
    let responseSent = false;

    try {
      const apiKey = process.env.OPENAI_API_KEY;
      const formData = req.body;
  
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Transfer-Encoding', 'chunked');
  
    
      res.write(JSON.stringify({ status: 'Process started', timestamp: new Date().toISOString() }));
  
    
      const generatedExam = await examService.generateExamWithGraphPreview(
        apiKey,
        formData,
        (update) => res.write(JSON.stringify(update)) 
      );

      const examData = {
        titleid: formData.titleid, 
        examdata: generatedExam,   
      };
  
      let examRecord = await examService.saveGeneratedExam(examData, generatedExam);
      console.log("exam saves successfulyy now returning the record ");

      if(!req.user?.userid)
      {
        console.log("no user data provided")
      }
      else 
      {
       await adminExamsService.addAdminExam({
          adminid: req.user.userid,
          examid: examRecord.examid,
        });
      }
  
      
  
      if (!responseSent) {
        res.write(JSON.stringify({ status: 'Process completed', exam: examRecord}));
        res.end();
        responseSent = true;
      }

    } catch (error) {
      if (!responseSent) {
        res.write(JSON.stringify({ status: 'Error', error: error }));
        res.end();
        responseSent = true;
      }
    }
  }
  
  public async generateYGSexams(req: RequestWithUser, res: Response, next: NextFunction): Promise<void> 
  {
    const apiKey = process.env.OPENAI_API_KEY;
    console.log("Exam controller : generate yks is called");
    const examService = Container.get(ExamService);
    const userService = Container.get(UserService);
    const adminUsuageService = Container.get(AdminUsuageService);
    const adminExamsService = Container.get(AdminExamsService);

    if (!req.user) {
      throw new Error("User is not authenticated.");
    }
  
    let responseSent = false;
  
    try {
      const formData = req.body;
  
   
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Transfer-Encoding', 'chunked');
  
      res.write(JSON.stringify({ status: 'Process started', timestamp: new Date().toISOString() }));
  
      console.log("going to find unused exams ");
      const unusedExam = await adminUsuageService.findUnusedExamByAdmin(req.user.userid);
  
      console.log("admin usuage servicce is called");
      if (unusedExam) {
        console.log("Returning an unused exam for the admin:", unusedExam);

        if(!req.user?.userid){
          console.log("no user id found");
        }
        else
        {
          
          await adminExamsService.addAdminExam({
          adminid: req.user.userid,
          examid: unusedExam.examid,
          });

          console.log("Unused exam added to AdminExams table for admin:", req.user.userid);
          await adminUsuageService.deleteAdminUsuage(req.user.userid, unusedExam.examid);
          console.log("Usage record deleted for admin:", req.user.userid, "and exam:", unusedExam.examid);

        }

        const examRecord = await examService.findExamById(unusedExam.examid);
        if (!examRecord) {
          throw new Error(`Exam with ID ${unusedExam.examid} not found`);
        }
  
        if (!responseSent) {
          res.write(JSON.stringify({ status: 'Unused exam found', exam: examRecord }));
          res.end();
          responseSent = true;
        }
        return;
      }
  
    
      console.log("No unused exams found. Generating a new exam.");
  
      const generatedExam = await examService.generateYGSexams(
        apiKey,
        formData,
        (update) => res.write(JSON.stringify(update)) 
      );
  
      
      const examContent = generatedExam;
  
      console.log('Generated Exam Content:', examContent);
  
      const examData = {
        titleid: 1,
        examdata: examContent,
      };
  
      let examRecord = await examService.saveGeneratedExam(examData, examContent);
      console.log("Exam saved successfully, now adding usage records");

      if(!req.user?.userid)
      {
          console.log("no user data provided")
      }
      else 
      {
          await adminExamsService.addAdminExam({
            adminid: req.user.userid,
            examid: examRecord.examid,
          });
      }
  
      const allAdmins = await userService.getAllAdmins();
  
 
      const usageRecords = allAdmins.map((admin: UserModel) => ({
        adminid: admin.userid,
        examid: examRecord.examid, 
        isUsed: admin.userid === req.user!.userid,
      }));

      await adminUsuageService.bulkCreateUsageRecords(usageRecords);
  
      console.log('Usage records added successfully.');
  
      if (!responseSent) {
        res.write(JSON.stringify({ status: 'Process completed', exam: examRecord }));
        res.end();
        responseSent = true;
        console.log("Process completed");
      }
    } catch (error) {
      if (!responseSent) {
        res.write(JSON.stringify({ status: 'Error', error: error }));
        res.end();
        responseSent = true;
      }
    }
  }
  
  public async getExamsByTitleId(req: RequestWithUser, res: Response, next: NextFunction): Promise<void> 
  {
    console.log("get exam by title id service is called");
    const examService = Container.get(ExamService);
    const adminExamsService = Container.get(AdminExamsService);
  
    try {
      if (!req.user) {
        throw new Error('User is not authenticated');
      }
  
      const titleid = parseInt(req.params.titleid);
      if (isNaN(titleid)) {
        throw new Error('Invalid titleid');
      }
  
      const adminId = req.user.userid;
  
   
      const adminExams = await adminExamsService.getExamsForAdmin(adminId);
      console.log("admin exams are fetched");
  
      const examIds = adminExams.map((adminExam: AdminExamsAttributes) => adminExam.examid);
  

      const exams = await examService.getExamsByTitleIdAndIds(titleid, examIds);
  
      res.status(200).json(exams);
    } catch (error) {
      next(error);
    }
  }
  
  
  public evaluateExam = async (req: Request, res: Response): Promise<void> => 
  {
    const apiKey = process.env.OPENAI_API_KEY;
    const examService = Container.get(ExamService);
    const { examId, userId, studentAnswers } = req.body;
  
    if (!examId || !userId || !studentAnswers) {
      res.status(400).json({ error: 'Missing examId, userId, or studentAnswers in the request body' });
      return;
    }
  
    try {
    
      const evaluation = await examService.evaluateExam(
        apiKey ,
        examId,
        userId,
        studentAnswers
      );
  
      if (!evaluation) {
        res.status(500).json({ error: 'Evaluation failed' });
        return;
      }
  
      res.status(200).json({
        message: `Exam evaluated successfully for user ${userId}`,
        totalScore: evaluation.totalScore,
        sectionAnalysis: evaluation.sectionAnalysis,
        feedback: evaluation.feedback,
      });
    } catch (error) {
      console.error('Error in ExamController:', error);
      res.status(500).json({ error: 'Evaluation failed' });
    }
  };

    
  public evaluateYksExam = async (req: Request, res: Response): Promise<void> => 
    {
      const examService = Container.get(ExamService);
      const { examId, userId, studentAnswers } = req.body;
    
      if (!examId || !userId || !studentAnswers) {
        res.status(400).json({ error: 'Missing examId, userId, or studentAnswers in the request body' });
        return;
      }
    
      try {
      
        const evaluation = await examService.evaluateYksExam(
          examId,
          userId,
          studentAnswers
        );
    
        if (!evaluation) {
          res.status(500).json({ error: 'Evaluation failed' });
          return;
        }
    
        res.status(200).json({
          message: `Exam evaluated successfully for user ${userId}`,
          totalScore: evaluation.totalScore,
          sectionAnalysis: evaluation.sectionAnalysis,
          feedback: evaluation.feedback,
        });
      } catch (error) {
        console.error('Error in ExamController:', error);
        res.status(500).json({ error: 'Evaluation failed' });
      }
    };
  

  public editExamById = async (req: Request, res: Response, next: NextFunction): Promise<void> => 
  {
    const examService = Container.get(ExamService);

    try {
      console.log("ExamController: edit exam by id is called");
  
      
      const { id } = req.params; 
      const { newContent } = req.body; 
  
      if (!id) {
        throw new Error("Exam ID is required");
      }
  
      if (!newContent) {
        throw new Error("New content is required");
      }
  
    
      const updatedExam = await examService.editExamById(id, newContent);
  
      res.status(200).json({
        message: "Exam updated successfully",
        data: updatedExam,
      });
    } catch (error) {
      console.error("Error in editExamById:", error);
      next(error); 
    }
  };

  
  
  

  
}
