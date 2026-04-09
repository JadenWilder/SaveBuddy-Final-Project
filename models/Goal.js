const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

const Goal = sequelize.define("Goal", {
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  targetAmount: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
});

module.exports = Goal;