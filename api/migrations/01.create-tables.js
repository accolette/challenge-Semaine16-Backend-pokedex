import { sequelize } from "../models/index.models.js";

await sequelize.drop();

await sequelize.sync();

console.log(
  " 🗃️ Tables created :",
  await sequelize.getQueryInterface().showAllTables(),
);

await sequelize.close();
