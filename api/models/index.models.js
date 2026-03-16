import { sequelize } from "../client/sequelize.client.js";
import { Member } from "./Member.js";
import { Pokemon } from "./Pokemon.js";
import { Team } from "./Team.js";
import { Type } from "./Type.js";

// One To Many

Member.belongsTo(Team, {
  as: "team",
  foreignKey: "team_id",
});

Team.hasMany(Member, {
  as: "members",
  foreignKey: "team_id",
});

// Many to Many

Type.belongsToMany(Pokemon, {
  as: "pokemons",
  through: "pokemon_type",
  foreignKey: "type_id",
  otherKey: "pokemon_id",
});

Pokemon.belongsToMany(Type, {
  as: "types",
  through: "pokemon_type",
  foreignKey: "pokemon_id",
  otherKey: "type_id",
});

Team.belongsToMany(Pokemon, {
  as: "pokemons",
  through: "team_pokemon",
  foreignKey: "team_id",
  otherKey: "pokemon_id",
});

Pokemon.belongsToMany(Team, {
  as: "teams",
  through: "team_pokemon",
  foreignKey: "pokemon_id",
  otherKey: "team_id",
});

export { sequelize, Pokemon, Type, Team, Member };
