const express = require("express");
const router = express.Router();

const Goal = require("../models/Goal");

/*
GET all goals
*/
router.get("/", async (req, res, next) => {
  try {
    const goals = await Goal.findAll();
    res.status(200).json(goals);
  } catch (error) {
    next(error);
  }
});

/*
GET goal by ID
*/
router.get("/:id", async (req, res, next) => {
  try {
    const goal = await Goal.findByPk(req.params.id);

    if (!goal) {
      return res.status(404).json({
        error: "Goal not found"
      });
    }

    res.status(200).json(goal);
  } catch (error) {
    next(error);
  }
});

/*
CREATE new goal
*/
router.post("/", async (req, res, next) => {
  try {
    const { title, targetAmount, UserId } = req.body;

    if (!title || !targetAmount || !UserId) {
      return res.status(400).json({
        error: "Title, targetAmount, and UserId required"
      });
    }

    const newGoal = await Goal.create(req.body);

    res.status(201).json(newGoal);
  } catch (error) {
    next(error);
  }
});

/*
UPDATE goal
*/
router.put("/:id", async (req, res, next) => {
  try {
    const goal = await Goal.findByPk(req.params.id);

    if (!goal) {
      return res.status(404).json({
        error: "Goal not found"
      });
    }

    await goal.update(req.body);

    res.status(200).json(goal);
  } catch (error) {
    next(error);
  }
});

/*
DELETE goal
*/
router.delete("/:id", async (req, res, next) => {
  try {
    const goal = await Goal.findByPk(req.params.id);

    if (!goal) {
      return res.status(404).json({
        error: "Goal not found"
      });
    }

    await goal.destroy();

    res.status(200).json({
      message: "Goal deleted successfully"
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;