const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Arbitre = sequelize.define("Arbitre", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  prenom: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  nationalite: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  confederation: {
    type: DataTypes.ENUM("UEFA", "CAF", "AFC", "CONMEBOL", "CONCACAF", "OFC"),
    allowNull: false,
  },
  categorie: {
    type: DataTypes.ENUM("Central", "Assistant", "Fourth", "VAR", "AVAR"),
    allowNull: false,
  },
  experience: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  statut: {
    type: DataTypes.ENUM("actif", "suspendu", "blesse", "retraite"),
    allowNull: false,
  },
});

module.exports = Arbitre;
