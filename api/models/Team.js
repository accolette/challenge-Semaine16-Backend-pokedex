import { Model, DataTypes } from "sequelize";
import { sequelize } from "../client/sequelize.client.js";

export class Team extends Model {}

Team.init(
  {
    name: {
      type: DataTypes.STRING(128),
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
    },
  },
  {
    sequelize,
    tableName: "team",
  },
);
