const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      username,
      password,
    } = req.body;

    if (
      !firstName ||
      !lastName ||
      !username ||
      !password
    ) {
      return res.status(400).json({
        message:
          "First name, last name, username and password are required.",
      });
    }

    const existingUser =
      await User.findOne({
        username: username.toLowerCase(),
      });

    if (existingUser) {
      return res.status(400).json({
        message:
          "This username already exists.",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      firstName,
      lastName,
      username:
        username.toLowerCase(),
      password: hashedPassword,
    });

    res.status(201).json({
      message:
        "Account created successfully.",
      user: {
        id: user._id,
        firstName:
          user.firstName,
        lastName:
          user.lastName,
        username:
          user.username,
      },
    });
  } catch (error) {
    res.status(500).json({
      message:
        "Unable to create account.",
      error: error.message,
    });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const {
      username,
      password,
    } = req.body;

    if (
      !username ||
      !password
    ) {
      return res.status(400).json({
        message:
          "Username and password are required.",
      });
    }

    const user =
      await User.findOne({
        username:
          username.toLowerCase(),
      });

    if (!user) {
      return res.status(400).json({
        message:
          "Invalid username or password.",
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
          "Invalid username or password.",
      });
    }

    const token = jwt.sign(
      {
        userId: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "30d",
      }
    );

    res.json({
      token,
      user: {
        id: user._id,
        firstName:
          user.firstName,
        lastName:
          user.lastName,
        username:
          user.username,
      },
    });
  } catch (error) {
    res.status(500).json({
      message:
        "Unable to login.",
      error: error.message,
    });
  }
});

module.exports = router;

