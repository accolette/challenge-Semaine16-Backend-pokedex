import { Team, Member, Pokemon } from "../models/index.models.js";
import { notFound } from "../utils/errors.js";

const teamsInfo = {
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
};

export const getAllTeams = async (req, res, next) => {
  try {
    const teams = await Team.findAll(teamsInfo);
    if (!teams.length) return next(notFound("No teams found"));
    res.status(200).json(teams);
  } catch (err) {
    next(err);
  }
};

export const getOneTeam = async (req, res, next) => {
  try {
    const team = await Team.findByPk(req.params.id, teamsInfo);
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

export const updateTeam = async (req, res, next) => {
  try {
    console.log(Object.keys(req.body));
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json("No data found for the update");
    }

    await Team.update(req.body, { where: { id: req.params.id } });
    const team = await Team.findByPk(req.params.id);

    if (req.body.addPokemon) {
      const addPokemon = await Pokemon.findOne({
        where: { name: req.body.addPokemon },
      });
      if (!addPokemon) return next(notFound("Pokemon name not found"));
      await team.addPokemon(addPokemon);
    }

    if (req.body.removePokemon) {
      const removePokemon = await Pokemon.findOne({
        where: { name: req.body.removePokemon },
      });
      if (!removePokemon) return next(notFound("Pokemon name not found"));
      await team.removePokemon(removePokemon);
    }

    res
      .status(201)
      .json({ "Data updated": await Team.findByPk(req.params.id, teamsInfo) });
  } catch (err) {
    next(err);
  }
};

export const deleteOneTeam = async (req, res, next) => {
  try {
    const team = await Team.destroy({ where: { id: req.params.id } });
    if (!team) return next(notFound("No team found"));
    res
      .status(200)
      .json(`Team with id ${req.params.id} has been successfully deleted`);
  } catch (err) {
    next(err);
  }
};
