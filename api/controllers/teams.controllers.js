import { Team, Member, Pokemon } from "../models/index.models.js";
import { notFound } from "../utils/errors.js";

export const getAllTeams = async (req, res, next) => {
  try {
    const teams = await Team.findAll({
      attributes: ["id", "name", "description"],
      include: [
        { model: Member, as: "members", attributes: ["username"] },
        {
          model: Pokemon,
          through: { attributes: [] },
          as: "pokemons",
          attributes: ["name"],
        },
      ],
    });
    if (!teams.length) return next(notFound("No teams found"));
    res.status(200).json(teams);
  } catch (err) {
    next(err);
  }
};

export const getOneTeam = async (req, res, next) => {
  try {
    const team = await Team.findByPk(req.params.id, {
      attributes: ["id", "name", "description"],
      include: [
        { model: Member, as: "members", attributes: ["username"] },
        {
          model: Pokemon,
          through: { attributes: [] },
          as: "pokemons",
          attributes: ["name"],
        },
      ],
    });
    if (!team) return next(notFound("No team found"));
    res.status(200).json(team);
  } catch (err) {
    next(err);
  }
};

export const createTeam = async (req, res, next) => {
  try {
    const team = await Team.create(req.body);
    res.status(201).json(team);
  } catch (err) {
    if (err.name == "SequelizeUniqueConstraintError") {
      return res.status(409).json({ error: err.errors[0].message });
    }
    next(err);
  }
};
