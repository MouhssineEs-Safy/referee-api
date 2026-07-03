const express = require("express");
const router = express.Router();
const { validateArbitre } = require("../middlewares/validate.middleware");
const {
  createArbitre,
  getArbitres,
  getArbitreById,
  updateArbitre,
  deleteArbitre,
  getArbitreMatchs
} = require("../controllers/arbitre.controller");

router.post("/", validateArbitre, createArbitre);
router.get("/", getArbitres);
router.get("/:id", getArbitreById);
router.put("/:id", validateArbitre, updateArbitre);
router.delete("/:id", deleteArbitre);
router.get("/:id/matchs", getArbitreMatchs);

module.exports = router;
