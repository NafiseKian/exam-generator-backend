import { DataTypes, Model, Optional, Sequelize } from 'sequelize';

// Define Title attributes interface
interface TitleAttributes {
  titleid: number;
  examtitle: string;
  createdby: number;
}

// Define attributes for creating a new Title (titleid can be optional)
interface TitleCreationAttributes extends Optional<TitleAttributes, 'titleid'> {}

// TitleModel class extends Sequelize's Model class
export class TitleModel extends Model<TitleAttributes, TitleCreationAttributes> implements TitleAttributes {
  public titleid!: number;
  public examtitle!: string;
  public createdby!: number;
}

// Initialization function for the Title model
export const initTitleModel = (sequelize: Sequelize) => {
  TitleModel.init({
    titleid: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    examtitle: {
      type: DataTypes.STRING(250),
      allowNull: false,
    },
    createdby: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'userid',
      },
    },
  }, {
    sequelize,
    tableName: 'titles',
    timestamps: false,
  });
};

export type titleInstance = typeof TitleModel & {
  new (): TitleModel;
};