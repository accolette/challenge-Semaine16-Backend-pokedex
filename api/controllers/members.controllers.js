import { Member, Team } from "../models/index.models.js";
import { notFound } from "../utils/errors.js";

const membersInfo = {
  attributes: ["id", "username"],
  include: [{ model: Team, as: "team", attributes: ["name"] }],
};

export const getAllMembers = async (req, res, next) => {
  try {
    const members = await Member.findAll(membersInfo);
    if (!members.length) return next(notFound("No members found"));
    res.status(200).json(members);
  } catch (err) {
    next(err);
  }
};

export const getOneMember = async (req, res, next) => {
  try {
    const member = await Member.findByPk(req.params.id, membersInfo);
    if (!member) return next(notFound("Member not found"));
    res.status(200).json(member);
  } catch (err) {
    next(err);
  }
};
