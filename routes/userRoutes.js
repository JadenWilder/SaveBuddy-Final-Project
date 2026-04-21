const express = require("express");
const router = express.Router();

const User = require("../models/User");

const authMiddleware = require("../middleware/authMiddleware");

/*
GET all users (PROTECTED)
*/
router.get("/", authMiddleware, async (req, res, next) => {
  try {
    const users = await User.findAll();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
});

/*
GET user by ID (PROTECTED + OWNERSHIP CHECK)
*/
router.get("/:id", authMiddleware, async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({
        error: "User not found"
      });
    }

    // Ownership check (user can only view their own data unless admin later)
    if (req.user.id !== parseInt(req.params.id)) {
      return res.status(403).json({
        error: "Access denied"
      });
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});

/*
CREATE user (NO AUTH needed for register flow OR keep open for now)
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
UPDATE user (PROTECTED + OWNERSHIP CHECK)
*/
router.put("/:id", authMiddleware, async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({
        error: "User not found"
      });
    }

    if (req.user.id !== parseInt(req.params.id)) {
      return res.status(403).json({
        error: "Access denied"
      });
    }

    await user.update(req.body);

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});

/*
DELETE user (PROTECTED + OWNERSHIP CHECK)
*/
router.delete("/:id", authMiddleware, async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({
        error: "User not found"
      });
    }

    if (req.user.id !== parseInt(req.params.id)) {
      return res.status(403).json({
        error: "Access denied"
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