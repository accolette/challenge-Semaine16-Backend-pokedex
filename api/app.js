import express from "express";
import "dotenv/config";

import teamsRouter from "./routes/teams.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Parses JSON request bodies: required to read req.body in POST / PATCH / PUT requests
app.use(express.json());

app.use("/teams", teamsRouter);

// TODO : error 404 and 500

app.listen(
  3000,
  console.log(`Serveur is running at http://localhost:${PORT}/`),
);
