const { Arbitre, Match, Affectation } = require("../models");

// Create
const createArbitre = async (req, res, next) => {
  try {
    const arbitre = await Arbitre.create(req.body);
    res.status(201).json(arbitre);
  } catch (error) {
    next(error);
  }
};

// Read All
const getArbitres = async (req, res, next) => {
  try {
    const arbitres = await Arbitre.findAll();
    res.status(200).json(arbitres);
  } catch (error) {
    next(error);
  }
};

// Read One
const getArbitreById = async (req, res, next) => {
  try {
    const arbitre = await Arbitre.findByPk(req.params.id);
    if (!arbitre) {
      return res.status(404).json({ error: "Arbitre not found" });
    }
    res.status(200).json(arbitre);
  } catch (error) {
    next(error);
  }
};

// Update
const updateArbitre = async (req, res, next) => {
  try {
    const arbitre = await Arbitre.findByPk(req.params.id);
    if (!arbitre) {
      return res.status(404).json({ error: "Arbitre not found" });
    }
    await arbitre.update(req.body);
    res.status(200).json(arbitre);
  } catch (error) {
    next(error);
  }
};

// Delete
const deleteArbitre = async (req, res, next) => {
  try {
    const arbitre = await Arbitre.findByPk(req.params.id);
    if (!arbitre) {
      return res.status(404).json({ error: "Arbitre not found" });
    }
    await arbitre.destroy();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

// Advanced Route: GET /arbitres/:id/matchs
const getArbitreMatchs = async (req, res, next) => {
  try {
    const arbitre = await Arbitre.findByPk(req.params.id, {
      include: [
        {
          model: Affectation,
          as: "affectations",
          include: [
            {
              model: Match,
              as: "match"
            }
          ]
        }
      ]
    });
    
    if (!arbitre) {
      return res.status(404).json({ error: "Arbitre not found" });
    }

    res.status(200).json(arbitre);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createArbitre,
  getArbitres,
  getArbitreById,
  updateArbitre,
  deleteArbitre,
  getArbitreMatchs
};