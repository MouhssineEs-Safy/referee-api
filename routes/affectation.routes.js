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

const { authenticate, authorize } = require("../middlewares/auth.middleware");

router.post("/", authenticate, authorize("admin", "commissaire"), validateAffectation, createAffectation);
router.get("/", authenticate, getAffectations);
router.get("/:id", authenticate, getAffectationById);
router.put("/:id", authenticate, authorize("admin", "commissaire"), validateAffectation, updateAffectation);
router.delete("/:id", authenticate, authorize("admin", "commissaire"), deleteAffectation);

module.exports = router;
