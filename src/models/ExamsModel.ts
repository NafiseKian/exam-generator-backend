import { DataTypes, Model, Optional, Sequelize } from 'sequelize';

// Define Exam attributes interface
interface ExamAttributes {
  examid: number;
  titleid: number;
  examdata: string;
  created_at: Date;
}

// Define attributes for creating a new Exam (examid and created_at can be optional)
interface ExamCreationAttributes extends Optional<ExamAttributes, 'examid' | 'created_at'> {}

// ExamModel class extends Sequelize's Model class
export class ExamModel extends Model<ExamAttributes, ExamCreationAttributes> implements ExamAttributes {
  public examid!: number;
  public titleid!: number;
  public examdata!: string;
  public created_at!: Date;
}

// Initialization function for the Exam model
export const initExamModel = (sequelize: Sequelize) => {
  ExamModel.init({
    examid: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    titleid: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'titles',
        key: 'titleid',
      },
    },
    examdata: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    },
  }, {
    sequelize,
    tableName: 'exams',
    timestamps: false,
  });
};

export type examInstance = typeof ExamModel & {
  new (): ExamModel;
};