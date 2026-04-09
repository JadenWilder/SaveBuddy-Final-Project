const express = require("express");
const router = express.Router();

const User = require("../models/User");

/*
GET all users
*/
router.get("/", async (req, res, next) => {
  try {
    const users = await User.findAll();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
});

/*
GET user by ID
*/
router.get("/:id", async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({
        error: "User not found"
      });
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});

/*
CREATE new user
*/
router.post("/", async (req, res, next) => {
  try {
    const { username, email } = req.body;

    if (!username || !email) {
      return res.status(400).json({
        error: "Username and email required"
      });
    }

    const newUser = await User.create(req.body);

    res.status(201).json(newUser);
  } catch (error) {
    next(error);
  }
});

/*
UPDATE user
*/
router.put("/:id", async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({
        error: "User not found"
      });
    }

    await user.update(req.body);

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});

/*
DELETE user
*/
router.delete("/:id", async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({
        error: "User not found"
      });
    }

    await user.destroy();

    res.status(200).json({
      message: "User deleted successfully"
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;