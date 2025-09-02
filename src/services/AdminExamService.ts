import { Service } from 'typedi';
import { AdminExamsModel } from '../models/AdminExams';
import { HTTPException } from '../exceptions/HTTPException';

@Service()
export class AdminExamsService {
  // Find all admin-exam records
  public async findAllAdminExams(): Promise<AdminExamsModel[]> {
    return await AdminExamsModel.findAll();
  }

  // Find admin-exam record by IDs
  public async findAdminExamById(adminid: number, examid: number): Promise<AdminExamsModel> {
    const record = await AdminExamsModel.findOne({ where: { adminid, examid } });
    if (!record) throw new HTTPException(404, 'AdminExam record not found');
    return record;
  }

   // Create a new admin-exam record
   public async createAdminExam(data: { adminid: number; examid: number }): Promise<AdminExamsModel> {
    // Ensure both fields are present
    if (!data.adminid || !data.examid) {
      throw new HTTPException(400, 'adminid and examid are required');
    }

    return await AdminExamsModel.create(data);
  }

  // Delete an admin-exam record by IDs
  public async deleteAdminExam(adminid: number, examid: number): Promise<AdminExamsModel> {
    const record = await this.findAdminExamById(adminid, examid);
    await AdminExamsModel.destroy({ where: { adminid, examid } });
    return record;
  }
  
  // Add a record for an admin exam
  async addAdminExam(adminExamData: { adminid: number; examid: number }): Promise<void> {
    await AdminExamsModel.create(adminExamData);
  }

  // Get exams for a specific admin
  async getExamsForAdmin(adminId: number): Promise<AdminExamsModel[]> {
    return AdminExamsModel.findAll({ where: { adminid: adminId } });
  }
}
