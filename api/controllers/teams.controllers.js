import { Team } from "../models/index.models.js";

export const getAllTeams = async (req, res, next) => {
  try {
    const teams = await Team.findAll();
    res.status(302).json(teams);
  } catch (error) {
    res.status(500).send("Serveur error :", error);
  }
};
