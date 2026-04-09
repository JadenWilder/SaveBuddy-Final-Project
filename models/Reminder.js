const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

const Reminder = sequelize.define("Reminder", {
  amount: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  frequency: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = Reminder;