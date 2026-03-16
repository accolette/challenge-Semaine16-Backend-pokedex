import Joi from "joi";
import { checkBody } from "../utils/checkBody.js";

const creationSchema = Joi.object({
  name: Joi.string().max(128).required(),
  description: Joi.string(),
});

export function validateCreation(req, res, next) {
  checkBody(creationSchema, req.body, res, next);
}
