import { sequelize } from "../models/index.models.js";

async function resetDb() {
  try {
    await sequelize.drop();
    await sequelize.sync();

    console.log(
      "🗃️ Tables created :",
      await sequelize.getQueryInterface().showAllTables(),
    );
  } catch (error) {
    console.error("❌ Database reset failed:", error);
  } finally {
    await sequelize.close();
  }
}

resetDb();
