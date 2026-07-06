const sequelize = require("../config/database");
const Arbitre = require("./arbitre.model");
const Match = require("./match.model");
const Affectation = require("./affectation.model");
const User = require("./user.model");

// Define associations
Arbitre.hasMany(Affectation, { foreignKey: "arbitreId", as: "affectations" });
Affectation.belongsTo(Arbitre, { foreignKey: "arbitreId", as: "arbitre" });

Match.hasMany(Affectation, { foreignKey: "matchId", as: "affectations" });
Affectation.belongsTo(Match, { foreignKey: "matchId", as: "match" });

module.exports = {
  sequelize,
  Arbitre,
  Match,
  Affectation,
  User
};
