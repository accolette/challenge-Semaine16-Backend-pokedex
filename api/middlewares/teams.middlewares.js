import Joi from "joi";
import { checkBody } from "../utils/checkBody.js";

const creationSchema = Joi.object({
  name: Joi.string().max(128).required(),
  description: Joi.string(),
});

const updateSchema = Joi.object({
  name: Joi.string().max(128),
  description: Joi.string(),
  addPokemon: Joi.string().max(128),
  removePokemon: Joi.string().max(128),
});

export function validateCreationUpdate(req, res, next) {
  if (req.method === "POST") {
    checkBody(creationSchema, req.body, res, next);
  } else if (req.method === "PATCH") {
    checkBody(updateSchema, req.body, res, next);
  }
}
