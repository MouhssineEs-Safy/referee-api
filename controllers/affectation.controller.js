const { Affectation } = require("../models");

// Create
const createAffectation = async (req, res, next) => {
  try {
    const affectation = await Affectation.create(req.body);
    res.status(201).json(affectation);
  } catch (error) {
    next(error);
  }
};

// Read All
const getAffectations = async (req, res, next) => {
  try {
    const affectations = await Affectation.findAll();
    res.status(200).json(affectations);
  } catch (error) {
    next(error);
  }
};

// Read One
const getAffectationById = async (req, res, next) => {
  try {
    const affectation = await Affectation.findByPk(req.params.id);
    if (!affectation) {
      return res.status(404).json({ error: "Affectation not found" });
    }
    res.status(200).json(affectation);
  } catch (error) {
    next(error);
  }
};

// Update
const updateAffectation = async (req, res, next) => {
  try {
    const affectation = await Affectation.findByPk(req.params.id);
    if (!affectation) {
      return res.status(404).json({ error: "Affectation not found" });
    }
    await affectation.update(req.body);
    res.status(200).json(affectation);
  } catch (error) {
    next(error);
  }
};

// Delete
const deleteAffectation = async (req, res, next) => {
  try {
    const affectation = await Affectation.findByPk(req.params.id);
    if (!affectation) {
      return res.status(404).json({ error: "Affectation not found" });
    }
    await affectation.destroy();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAffectation,
  getAffectations,
  getAffectationById,
  updateAffectation,
  deleteAffectation
};
