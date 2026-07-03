const { Match, Arbitre, Affectation } = require("../models");

// Create
const createMatch = async (req, res, next) => {
  try {
    const match = await Match.create(req.body);
    res.status(201).json(match);
  } catch (error) {
    next(error);
  }
};

// Read All
const getMatchs = async (req, res, next) => {
  try {
    const matchs = await Match.findAll();
    res.status(200).json(matchs);
  } catch (error) {
    next(error);
  }
};

// Read One
const getMatchById = async (req, res, next) => {
  try {
    const match = await Match.findByPk(req.params.id);
    if (!match) {
      return res.status(404).json({ error: "Match not found" });
    }
    res.status(200).json(match);
  } catch (error) {
    next(error);
  }
};

// Update
const updateMatch = async (req, res, next) => {
  try {
    const match = await Match.findByPk(req.params.id);
    if (!match) {
      return res.status(404).json({ error: "Match not found" });
    }
    await match.update(req.body);
    res.status(200).json(match);
  } catch (error) {
    next(error);
  }
};

// Delete
const deleteMatch = async (req, res, next) => {
  try {
    const match = await Match.findByPk(req.params.id);
    if (!match) {
      return res.status(404).json({ error: "Match not found" });
    }
    await match.destroy();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

// Advanced Route: GET /matchs/:id/arbitres
const getMatchArbitres = async (req, res, next) => {
  try {
    const match = await Match.findByPk(req.params.id, {
      include: [
        {
          model: Affectation,
          as: "affectations",
          include: [
            {
              model: Arbitre,
              as: "arbitre"
            }
          ]
        }
      ]
    });
    
    if (!match) {
      return res.status(404).json({ error: "Match not found" });
    }

    res.status(200).json(match);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createMatch,
  getMatchs,
  getMatchById,
  updateMatch,
  deleteMatch,
  getMatchArbitres
};
