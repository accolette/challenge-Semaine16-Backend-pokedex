import argon2 from "argon2";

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

export const register = async (req, res, next) => {
  req.body.password = await argon2.hash(req.body.password);

  try {
    if (req.body.team) {
      const teamId = await Team.findOne({ where: { name: req.body.team } });
      req.body.team_id = teamId.id;
    }

    const member = await Member.create(req.body);
    res.status(201).json(`New member created : ${member.username}`);
  } catch (err) {
    if (err.name == "SequelizeUniqueConstraintError") {
      return res.status(409).json({ error: "Username already exists" });
    }
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const member = await Member.findOne({
      where: { username: req.body.username },
    });
    if (!member || !(await argon2.verify(member.password, req.body.password))) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    res.status(200).json(`Welcome : ${member.username}`);
  } catch (err) {
    next(err);
  }
};
