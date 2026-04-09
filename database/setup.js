const sequelize = require("./db");

const User = require("../models/User");
const Goal = require("../models/Goal");
const Reminder = require("../models/Reminder");

User.hasMany(Goal);
Goal.belongsTo(User);

User.hasMany(Reminder);
Reminder.belongsTo(User);

sequelize.sync({ force: true })
.then(() => {
  console.log("Database synced!");
  process.exit();
});