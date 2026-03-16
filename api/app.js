import express from "express";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Yellow World");
});

// TODO : error 404 and 500

app.listen(
  3000,
  console.log(`Serveur is running at http://localhost:${PORT}/`),
);
