import { DataTypes, Model, Optional, Sequelize } from 'sequelize';

// Define Grade attributes interface
interface GradeAttributes {
  gradeid: number;
  userid: number;
  examid: number;
  score: object;
}

// Define attributes for creating a new Grade (gradeid can be optional)
interface GradeCreationAttributes extends Optional<GradeAttributes, 'gradeid'> {}

// GradeModel class extends Sequelize's Model class
export class GradeModel extends Model<GradeAttributes, GradeCreationAttributes> implements GradeAttributes {
  public gradeid!: number;
  public userid!: number;
  public examid!: number;
  public score!: object;
}

// Initialization function for the Grade model
export const initGradeModel = (sequelize: Sequelize) => {
  GradeModel.init({
    gradeid: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userid: {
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
    score: {
      type: DataTypes.JSON,
      allowNull: false,
    },
  }, {
    sequelize,
    tableName: 'grades',
    timestamps: false,
  });
};

export type gradeInstance = typeof GradeModel & {
  new (): GradeModel;
};

