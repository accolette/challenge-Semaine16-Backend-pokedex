import { Team } from "../models/index.models.js";

export const getAllTeams = async (req, res, next) => {
  try {
    const teams = await Team.findAll({
      attributes: ["id", "name", "description"],
    });
    res.status(302).json(teams);
  } catch (error) {
    res.status(500).send("Serveur error :", error);
  }
};

export const getOneTeam = async (req, res, next) => {
  try {
    const team = await Team.findByPk(req.params.id, {
      attributes: ["id", "name", "description"],
    });
    res.status(302).json(team);
  } catch (error) {
    res.status(500).send("Serveur error :", error);
  }
};
