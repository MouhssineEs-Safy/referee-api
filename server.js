require("dotenv").config();
const express = require("express");
const { sequelize } = require("./models"); // Automatically imports index.js
const logger = require("./middlewares/logger.middleware");
const errorHandler = require("./middlewares/error.middleware");

// Import routes
const arbitreRoutes = require("./routes/arbitre.routes");
const matchRoutes = require("./routes/match.routes");
const affectationRoutes = require("./routes/affectation.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(logger);

// Routes
app.use("/arbitres", arbitreRoutes);
app.use("/matchs", matchRoutes);
app.use("/affectations", affectationRoutes);
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the FIFA Referee API",
  });
});

// Centralized Error Handling
app.use(errorHandler);

// Connect to PostgreSQL & Sync Models
sequelize
  .authenticate()
  .then(() => {
    console.log("✅ Connected to PostgreSQL!");
    return sequelize.sync({ alter: true }); // Automatically update tables to match models
  })
  .then(() => {
    console.log("✅ Tables synchronized!");

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ Database connection failed:", error);
  });
