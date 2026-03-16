import {
  sequelize,
  Pokemon,
  Type,
  Team,
  Member,
} from "../models/index.models.js";

import { members } from "./data.members.js";
import { pokemonTypes } from "./data.pokemon-types.js";
import { pokemons } from "./data.pokemons.js";
import { teamPokemons } from "./data.team-pokemons.js";
import { teams } from "./data.teams.js";
import { types } from "./data.types.js";

async function seed() {
  try {
    await sequelize.sync({ force: true });

    await Pokemon.bulkCreate(pokemons);
    await Type.bulkCreate(types);
    await Team.bulkCreate(teams);
    await Member.bulkCreate(members);

    for (const relation of pokemonTypes) {
      const pokemon = await Pokemon.findByPk(relation.pokemon_id);
      const typeRecord = await Type.findByPk(relation.type_id);
      await pokemon.addType(typeRecord);
    }

    for (const relation of teamPokemons) {
      const team = await Team.findByPk(relation.team_id);
      const pokemonRecord = await Pokemon.findByPk(relation.pokemon_id);
      await team.addPokemon(pokemonRecord);
    }

    console.log("✅ Seeding complete!");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
  } finally {
    await sequelize.close();
  }
}

seed();
