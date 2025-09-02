import { Service } from 'typedi';
import { GradeModel } from '../models/GradesModel';
import { HTTPException } from '../exceptions/HTTPException';
import { CreateGradeInterface, UpdateGradeInterface } from '../interfaces/GradeInterface';
import { ExamModel } from '../models/ExamsModel';

@Service()
export class GradeService {
  // Find all grades
  public async findAllGrades(): Promise<GradeModel[]> {
    return await GradeModel.findAll({
      attributes: ['gradeid', 'userid', 'examid', 'score'],
    });
  }

  // Find grade by ID
  public async findGradeById(gradeId: number): Promise<GradeModel> {
    const grade = await GradeModel.findByPk(gradeId);
    if (!grade) throw new HTTPException(404, 'Grade Not Found');
    return grade;
  }

  // Create a new grade
  public async createGrade(gradeData: CreateGradeInterface): Promise<GradeModel> {
    return await GradeModel.create(gradeData);
  }

  // Update grade by ID
  public async updateGradeById(gradeId: number, gradeData: UpdateGradeInterface): Promise<GradeModel> {
    const grade = await GradeModel.findByPk(gradeId);
    if (!grade) throw new HTTPException(404, 'Grade Not Found');

    await GradeModel.update(gradeData, { where: { gradeid: gradeId } });

    const updatedGrade = await GradeModel.findByPk(gradeId);
    if (!updatedGrade) throw new HTTPException(404, 'Grade Not Found After Update');

    return updatedGrade;
  }

  // Delete grade by ID
  public async deleteGradeById(gradeId: number): Promise<GradeModel> {
    const grade = await GradeModel.findByPk(gradeId);
    if (!grade) throw new HTTPException(404, 'Grade Not Found');

    await GradeModel.destroy({ where: { gradeid: gradeId } });
    return grade;
  }

  public async findGradesByUserAndTitle(userId: number, titleId: number): Promise<GradeModel[]> {
    console.log("get grades arrived to services");
    return await GradeModel.findAll({
      attributes: ['gradeid', 'userid', 'examid', 'score'],
      include: [
        {
          model: ExamModel,
          as: 'exam', // Match the alias used in the relationship
          attributes: ['titleid'], // Select only the titleid field
          required: true, // Inner join to ensure the titleId condition is applied
          where: { titleid: titleId }, // Filter by titleId
        },
      ],
      where: { userid: userId }, // Filter by userId
    });
  }
  
  

}
