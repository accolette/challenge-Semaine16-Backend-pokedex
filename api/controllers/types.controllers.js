import { Type } from "../models/index.models.js";
import { notFound } from "../utils/errors.js";

export const getAllTypes = async (req, res, next) => {
  try {
    const types = await Type.findAll({ attributes: ["id", "name", "color"] });
    if (!types.length) return next(notFound("No types found"));
    res.status(200).json(types);
  } catch (err) {
    next(err);
  }
};

export const getOneType = async (req, res, next) => {
  try {
    const type = await Type.findByPk(req.params.id, {
      attributes: ["id", "name", "color"],
    });
    if (!type) return next(notFound("Type not found"));
    res.status(200).json(type);
  } catch (err) {
    next(err);
  }
};
