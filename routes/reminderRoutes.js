const express = require("express");
const router = express.Router();

const Reminder = require("../models/Reminder");

/*
GET all reminders
*/
router.get("/", async (req, res, next) => {
  try {
    const reminders = await Reminder.findAll();
    res.status(200).json(reminders);
  } catch (error) {
    next(error);
  }
});

/*
GET reminder by ID
*/
router.get("/:id", async (req, res, next) => {
  try {
    const reminder = await Reminder.findByPk(req.params.id);

    if (!reminder) {
      return res.status(404).json({
        error: "Reminder not found"
      });
    }

    res.status(200).json(reminder);
  } catch (error) {
    next(error);
  }
});

/*
CREATE reminder
*/
router.post("/", async (req, res, next) => {
  try {
    const { amount, frequency, UserId } = req.body;

    if (!amount || !frequency || !UserId) {
      return res.status(400).json({
        error: "Amount, frequency, and UserId required"
      });
    }

    const newReminder = await Reminder.create(req.body);

    res.status(201).json(newReminder);
  } catch (error) {
    next(error);
  }
});

/*
UPDATE reminder
*/
router.put("/:id", async (req, res, next) => {
  try {
    const reminder = await Reminder.findByPk(req.params.id);

    if (!reminder) {
      return res.status(404).json({
        error: "Reminder not found"
      });
    }

    await reminder.update(req.body);

    res.status(200).json(reminder);
  } catch (error) {
    next(error);
  }
});

/*
DELETE reminder
*/
router.delete("/:id", async (req, res, next) => {
  try {
    const reminder = await Reminder.findByPk(req.params.id);

    if (!reminder) {
      return res.status(404).json({
        error: "Reminder not found"
      });
    }

    await reminder.destroy();

    res.status(200).json({
      message: "Reminder deleted successfully"
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;