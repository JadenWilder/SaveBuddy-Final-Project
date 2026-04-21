const sequelize = require("./db");

const User = require("../models/User");
const Goal = require("../models/Goal");
const Reminder = require("../models/Reminder");

User.hasMany(Goal);
Goal.belongsTo(User);

User.hasMany(Reminder);
Reminder.belongsTo(User);

async function seedDatabase() {
  try {
    await sequelize.sync({ force: true });

    const user1 = await User.create({
      username: "jaden",
      email: "jaden@email.com",
      password: "123456",
      role: "user"
    });

    await Goal.create({
      title: "Emergency Fund",
      targetAmount: 500,
      UserId: user1.id
    });

    await Reminder.create({
      amount: 20,
      frequency: "twice weekly",
      UserId: user1.id
    });

    console.log("Seeded database successfully!");

    process.exit();

  } catch (error) {
    console.error("Seeding failed:", error);
  }
}

seedDatabase();