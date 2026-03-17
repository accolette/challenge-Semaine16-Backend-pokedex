import { Type, Pokemon } from "../models/index.models.js";
import { notFound } from "../utils/errors.js";

const pokemonsInfo = {
  attributes: { exclude: ["createdAt", "updatedAt"] },
  include: [
    {
      model: Type,
      through: { attributes: [] },
      as: "types",
      attributes: ["name", "color"],
    },
  ],
};

export const getAllPokemons = async (req, res, next) => {
  try {
    const pokemons = await Pokemon.findAll({ attributes: ["id", "name"] });
    if (!pokemons.length) return next(notFound("No pokemons found"));
    res.status(200).json(pokemons);
  } catch (err) {
    next(err);
  }
};

export const getOnePokemon = async (req, res, next) => {
  try {
    const pokemon = await Pokemon.findByPk(req.params.id, pokemonsInfo);
    if (!pokemon) return next(notFound("Pokemon not found"));
    res.status(200).json(pokemon);
  } catch (err) {
    next(err);
  }
};
