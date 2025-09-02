
import { DataTypes, Model, Optional, Sequelize } from 'sequelize';

// Define Exam attributes interface
export interface AdminExamsAttributes {
    adminid : number ;
    examid: number;

}

// Define attributes for creating a new admin usuage record
interface AdminExamsCreationAttributes extends AdminExamsAttributes {}

// AdminExamsModel class extends Sequelize's Model class
export class AdminExamsModel extends Model<AdminExamsAttributes,  AdminExamsCreationAttributes> implements AdminExamsAttributes {
    public adminid!: number; 
    public examid!: number;

}

// Initialization function for the Admin Usuage model
export const initAdminExamsModel = (sequelize: Sequelize) => {
    AdminExamsModel.init({
    adminid: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'userid',
      },
    
    },
    examid: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'exams',
            key: 'examid',
        },
    },
  }, {
    sequelize,
    tableName: 'AdminExams',
    timestamps: false,
  });
};

export type AdminExamsInstance = typeof AdminExamsModel & {
  new (): AdminExamsModel;
};
