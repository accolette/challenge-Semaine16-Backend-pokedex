import express from "express";
import "dotenv/config";
import cors from "cors";
import { xss } from "express-xss-sanitizer";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

import teamsRouter from "./routes/teams.routes.js";
import pokemonsRouter from "./routes/pokemons.routes.js";
import typesRouter from "./routes/types.routes.js";
import membersRouter from "./routes/members.routes.js";
import {
  errorHandler,
  notFoundHandler,
} from "./middlewares/commons.middlewares.js";

// ================== SETTINGS ==================

const app = express();
const PORT = process.env.PORT || 3000;
const allowedOrigins =
  process.env.NODE_ENV === "production"
    ? ["https://monfront.com"]
    : [`http://localhost:${PORT}`];
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Pokedex API",
      version: "1.0.0",
      description: "Documentation de l'API Pokedex",
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["./routes/*.js"], // 👈 Swagger va lire les commentaires dans ces fichiers
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);

// CORS: allows external clients (frontend, tools, other APIs) to call the API
app.use(cors({ origin: allowedOrigins }));
// XSS sanitizer: protects against malicious scripts injected in user input
app.use(xss());
// Parses JSON request bodies: required to read req.body in POST / PATCH / PUT requests. Using a limit for payload attac
app.use(express.json({ limit: "10kb" }));
// Standard headers reforced, hidden infos and XSS attack blocker
app.use(helmet());
// Swagger for docs
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ================== ROUTES ==================

app.use("/teams", teamsRouter);
app.use("/pokemons", pokemonsRouter);
app.use("/types", typesRouter);
app.use("/members", membersRouter);

app.use(notFoundHandler); // 404
app.use(errorHandler); // 500

// ================== LISTENER ==================

app.listen(PORT, () => {
  console.log(`Serveur is running at http://localhost:${PORT}/`);
});
