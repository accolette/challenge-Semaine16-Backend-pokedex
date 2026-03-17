import { Model, DataTypes } from "sequelize";
import { sequelize } from "../client/sequelize.client.js";

export class Member extends Model {}

Member.init(
  {
    username: {
      type: DataTypes.STRING(128),
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "member",
  },
);
