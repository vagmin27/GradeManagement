import User from "../models/User.js";

import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";


// REGISTER

export const register = async (
  req,
  res
) => {

  try {

    const {
      name,
      studentId,
      email,
      password,
    } = req.body;

    const existingUser =
      await User.findOne({
        email,
      });

    if (existingUser) {

      return res.status(400).json({
        message:
          "User already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    const user =
      await User.create({
        name,
        studentId,
        email,
        password:
          hashedPassword,
      });

    res.status(201).json({
      message:
        "Registration Successful",
      user,
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });
  }
};


// LOGIN

export const login = async (
  req,
  res
) => {

  try {

    const {
      loginId,
      password,
    } = req.body;

    const user =
      await User.findOne({
        $or: [
          {
            email: loginId,
          },
          {
            studentId: loginId,
          },
        ],
      });

    if (!user) {

      return res.status(400).json({
        message:
          "User not found",
      });
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {

      return res.status(400).json({
        message:
          "Invalid password",
      });
    }

    const token =
      jwt.sign(
        {
          id: user._id,
          role: user.role,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "7d",
        }
      );

    res.json({
      token,
      user,
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });
  }
};