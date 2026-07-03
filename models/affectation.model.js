const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Affectation = sequelize.define("Affectation", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  arbitreId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  matchId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM("central", "assistant", "VAR", "AVAR", "4e"),
    allowNull: false,
  },
}, {
  indexes: [
    {
      unique: true,
      fields: ['arbitreId', 'matchId', 'role']
    },
    {
      fields: ['arbitreId']
    },
    {
      fields: ['matchId']
    }
  ]
});

module.exports = Affectation;
