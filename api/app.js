import express from "express";
import "dotenv/config";

import teamsRouter from "./routes/teams.routes.js";
import pokemonsRouter from "./routes/pokemons.routes.js";
import typesRouter from "./routes/types.routes.js";
import membersRouter from "./routes/members.routes.js";
import {
  errorHandler,
  notFoundHandler,
} from "./middlewares/commons.middlewares.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Parses JSON request bodies: required to read req.body in POST / PATCH / PUT requests
app.use(express.json());

app.use("/teams", teamsRouter);
app.use("/pokemons", pokemonsRouter);
app.use("/types", typesRouter);
app.use("/members", membersRouter);

app.use(notFoundHandler); // 404
app.use(errorHandler); // 500

app.listen(
  3000,
  console.log(`Serveur is running at http://localhost:${PORT}/`),
);
