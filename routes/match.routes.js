const express = require("express");
const router = express.Router();
const { validateMatch } = require("../middlewares/validate.middleware");
const {
  createMatch,
  getMatchs,
  getMatchById,
  updateMatch,
  deleteMatch,
  getMatchArbitres
} = require("../controllers/match.controller");

router.post("/", validateMatch, createMatch);
router.get("/", getMatchs);
router.get("/:id", getMatchById);
router.put("/:id", validateMatch, updateMatch);
router.delete("/:id", deleteMatch);
router.get("/:id/arbitres", getMatchArbitres);

module.exports = router;
