import { DataTypes, Model, Optional, Sequelize } from 'sequelize';

// Define User attributes interface
interface UserAttributes {
  userid: number;
  username: string;
  role: string;
  created_at: Date;
  password: string;
}

// Define attributes for creating a new User (userid can be optional)
interface UserCreationAttributes extends Optional<UserAttributes, 'userid' | 'created_at'> {}

// UserModel class extends Sequelize's Model class
export class UserModel extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public userid!: number;
  public username!: string;
  public role!: string;
  public created_at!: Date;
  public password!: string;
}

// Initialization function for the User model
export const initUserModel = (sequelize: Sequelize) => {
  UserModel.init({
    userid: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    role: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
  }, {
    sequelize,
    tableName: 'users',
    timestamps: false,
  });
};


export type userInstance = typeof UserModel & {
  new (): UserModel;
};