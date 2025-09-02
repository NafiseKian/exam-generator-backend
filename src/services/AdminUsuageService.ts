import { Service } from 'typedi';
import { AdminUsuageModel } from '../models/AdminUsageModel';
import { HTTPException } from '../exceptions/HTTPException';
import { ExamModel } from '../models/ExamsModel';

@Service()
export class AdminUsuageService {
  // Find all admin-usage records
  public async findAllAdminUsuage(): Promise<AdminUsuageModel[]> {
    return await AdminUsuageModel.findAll();
  }

  // Find admin-usage record by IDs
  public async findAdminUsuageByIds(adminid: number, examid: number): Promise<AdminUsuageModel> {
    const record = await AdminUsuageModel.findOne({ where: { adminid, examid } });
    if (!record) throw new HTTPException(404, 'AdminUsuage record not found');
    return record;
  }

  public async findUnusedExamByAdmin(adminid: number): Promise<AdminUsuageModel | null> 
  {
    console.log("Admin usage servcices : going to find admin unsuded exams for admin with id" , adminid);
    return await AdminUsuageModel.findOne({
      where: { adminid, isUsed: false }, // Find an unused exam for the admin
    });
  }
  

  // Bulk create admin-usage records
  public async bulkCreateUsageRecords(records: { adminid: number; examid: number; isUsed: boolean }[]): Promise<AdminUsuageModel[]> {
    // Ensure at least one record is provided
    if (!records || records.length === 0) {
      throw new HTTPException(400, 'No usage records provided for bulk creation');
    }

    // Validate each record (optional, for stricter validation)
    records.forEach((record) => {
      if (record.adminid === undefined || record.examid === undefined || record.isUsed === undefined) {
        throw new HTTPException(400, 'Each record must include adminid, examid, and isUsed fields');
      }
    });

    // Insert multiple records into the AdminUsage table
    return await AdminUsuageModel.bulkCreate(records);
  }

  // Delete admin-usage record by IDs
  public async deleteAdminUsuage(adminid: number, examid: number): Promise<AdminUsuageModel> {
    const record = await this.findAdminUsuageByIds(adminid, examid);
    await AdminUsuageModel.destroy({ where: { adminid, examid } });
    return record;
  }

  
}
