import { Sequelize } from "sequelize";
import "dotenv/config";

export const sequelize = new Sequelize(process.env.PG_URL, {
  dialect: "postgres",
  define: {
    freezeTableName: true,
    timestamps: true,
    underscored: true,
  },
  logging: false,
});

// Connection test
try {
  await sequelize.authenticate();
  console.log("✅ Connection OK");
} catch (error) {
  console.error("❌ DB connection failed:", error);
}
