import JoiBase from "joi";
import { joiPasswordExtendCore } from "joi-password";

import { checkBody } from "../utils/checkBody.js";

const Joi = JoiBase.extend(joiPasswordExtendCore);

const creationSchema = Joi.object({
  username: Joi.string().max(128).required().messages({
    "string.empty": "Username is required",
    "string.max": "Username must be under 128 characters",
  }),
  password: Joi.string()
    .min(8)
    .minOfSpecialCharacters(1)
    .minOfUppercase(1)
    .minOfLowercase(1)
    .minOfNumeric(1)
    .noWhiteSpaces()
    .required()
    .messages({
      "password.minOfUppercase":
        "Password must contain at least one uppercase letter",
      "password.minOfLowercase":
        "Password must contain at least one lowercase letter",
      "password.minOfNumeric": "Password must contain at least one number",
      "password.minOfSpecialCharacters":
        "Password must contain at least one special character",
      "password.noWhiteSpaces": "Password must not contain spaces",
    }),
  team: Joi.string().max(128),
});

const updateSchema = Joi.object({
  username: Joi.string().max(128).messages({
    "string.empty": "Username is required",
    "string.max": "Username must be under 128 characters",
  }),
  password: Joi.string()
    .min(8)
    .minOfSpecialCharacters(1)
    .minOfUppercase(1)
    .minOfLowercase(1)
    .minOfNumeric(1)
    .noWhiteSpaces()
    .messages({
      "password.minOfUppercase":
        "Password must contain at least one uppercase letter",
      "password.minOfLowercase":
        "Password must contain at least one lowercase letter",
      "password.minOfNumeric": "Password must contain at least one number",
      "password.minOfSpecialCharacters":
        "Password must contain at least one special character",
      "password.noWhiteSpaces": "Password must not contain spaces",
    }),
  addTeam: Joi.string().max(128),
});

export function validateCreationUpdate(req, res, next) {
  if (req.method === "POST") {
    checkBody(creationSchema, req.body, res, next);
  } else if (req.method === "PATCH") {
    checkBody(updateSchema, req.body, res, next);
  }
}
