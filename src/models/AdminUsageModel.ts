
import { DataTypes, Model, Optional, Sequelize } from 'sequelize';

// Define Exam attributes interface
interface AdminUsuageAttributes {
    adminid : number ;
    examid: number;
    isUsed : boolean ;
}

// Define attributes for creating a new admin usuage record
interface UsuaageCreationAttributes extends AdminUsuageAttributes {}

// AdminUsuageModel class extends Sequelize's Model class
export class AdminUsuageModel extends Model<AdminUsuageAttributes,  UsuaageCreationAttributes> implements AdminUsuageAttributes {
    public adminid!: number; 
    public examid!: number;
    public isUsed!: boolean;
}

// Initialization function for the Admin Usuage model
export const initAdminUsuageModel = (sequelize: Sequelize) => {
    AdminUsuageModel.init({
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
    isUsed : {
        type : DataTypes.BOOLEAN ,
    }
  }, {
    sequelize,
    tableName: 'AdminUsuage',
    timestamps: false,
  });
};

export type adminUsageInstance = typeof AdminUsuageModel & {
  new (): AdminUsuageModel;
};
