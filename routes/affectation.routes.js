const express = require("express");
const router = express.Router();
const { validateAffectation } = require("../middlewares/validate.middleware");
const {
  createAffectation,
  getAffectations,
  getAffectationById,
  updateAffectation,
  deleteAffectation
} = require("../controllers/affectation.controller");

router.post("/", validateAffectation, createAffectation);
router.get("/", getAffectations);
router.get("/:id", getAffectationById);
router.put("/:id", validateAffectation, updateAffectation);
router.delete("/:id", deleteAffectation);

module.exports = router;
