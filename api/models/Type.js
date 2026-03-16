import { Model, DataTypes } from "sequelize";
import { sequelize } from "../client/sequelize.client.js";

export class Type extends Model {}

Type.init(
  {
    name: {
      type: DataTypes.STRING(128),
      allowNull: false,
      unique: true,
    },
    color: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "type",
  },
);
