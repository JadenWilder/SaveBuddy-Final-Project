require("dotenv-safe").config();

const express = require("express");
const app = express();
const authRoutes = require("./routes/authRoutes");

// Middleware
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

// Routes
const userRoutes = require("./routes/userRoutes");
const goalRoutes = require("./routes/goalRoutes");
const reminderRoutes = require("./routes/reminderRoutes");
const healthRoutes = require("./routes/health");

// Core middleware
app.use(express.json());
app.use(logger);

// Health check route (observability)
app.use("/health", healthRoutes);

// API Versioning (future scalability)
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/goals", goalRoutes);
app.use("/api/v1/reminders", reminderRoutes);
app.use("/api/v1/auth", authRoutes);

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Export app for testing
module.exports = app;