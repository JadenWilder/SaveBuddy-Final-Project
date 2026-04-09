require("dotenv").config();

const express = require("express");
const app = express();

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

app.use(express.json());
app.use(logger);

app.use("/users", require("./routes/userRoutes"));
app.use("/goals", require("./routes/goalRoutes"));
app.use("/reminders", require("./routes/reminderRoutes"));

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});