import argon2 from "argon2";
import jwt from "jsonwebtoken";
import "dotenv/config";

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
    return res.status(200).json(members);
  } catch (err) {
    next(err);
  }
};

export const getOneMember = async (req, res, next) => {
  try {
    const member = await Member.findByPk(req.params.id, membersInfo);
    if (!member) {
      return next(notFound("Member not found"));
    }
    return res.status(200).json(member);
  } catch (err) {
    next(err);
  }
};

export const register = async (req, res, next) => {
  req.body.password = await argon2.hash(req.body.password);

  try {
    if (req.body.team) {
      const teamId = await Team.findOne({ where: { name: req.body.team } });
      if (!teamId) {
        return next(notFound("Team not found"));
      }
      req.body.team_id = teamId.id;
    }

    const member = await Member.create(req.body);
    return res.status(201).json(`New member created : ${member.username}`);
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

    const token = jwt.sign({ member_id: member.id }, process.env.JWT_SECRET, {
      expiresIn: "2h",
    });

    return res.status(200).json({
      token: token,
      member: { id: member.id, username: member.username },
    });
  } catch (err) {
    next(err);
  }
};

export const aboutMe = async (req, res, next) => {
  try {
    const member = await Member.findByPk(req.member.member_id, membersInfo);
    if (!member) {
      return next(notFound("Member not found"));
    }
    return res.status(200).json(member);
  } catch (err) {
    next(err);
  }
};

export const modifyMe = async (req, res, next) => {
  try {
    if (req.body.password) {
      req.body.password = await argon2.hash(req.body.password);
    }

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json("No data found for the update");
    }

    if (req.body.addTeam) {
      const addTeam = await Team.findOne({
        where: { name: req.body.addTeam },
      });
      if (!addTeam) return next(notFound("Team name not found"));
      req.body.team_id = addTeam.id;
    }

    await Member.update(req.body, {
      where: { id: req.member.member_id },
    });

    res.status(200).json({
      "Data updated": await Member.findByPk(req.member.member_id, membersInfo),
    });
  } catch (err) {
    next(err);
  }
};
