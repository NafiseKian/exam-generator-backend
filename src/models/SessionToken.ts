import { DataTypes, Model, Optional, Sequelize } from 'sequelize';

interface SessionTokenAttributes {
  token_id: number;
  user_id: number;
  access_token: string;
  refresh_token: string;
  issued_at: Date;
  expires_at: Date;
}

interface SessionTokenCreationAttributes extends Optional<SessionTokenAttributes, 'token_id'> {}

export class SessionTokenModel extends Model<SessionTokenAttributes, SessionTokenCreationAttributes> implements SessionTokenAttributes {
  public token_id!: number;
  public user_id!: number;
  public access_token!: string;
  public refresh_token!: string;
  public issued_at!: Date;
  public expires_at!: Date;
}

export const initSessionTokenModel = (sequelize: Sequelize) => {
  SessionTokenModel.init({
    token_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'users', 
        key: 'userid',
      },
      allowNull: false
    },
    access_token: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    refresh_token: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    issued_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    expires_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  }, {
    sequelize,
    tableName: 'SessionTokens',
    timestamps: false,
  });
};

export type sessionTokenInstance = typeof SessionTokenModel & {
  new (): SessionTokenModel;
};
