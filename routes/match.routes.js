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

const { authenticate, authorize } = require("../middlewares/auth.middleware");

router.post("/", authenticate, authorize("admin", "commissaire"), validateMatch, createMatch);
router.get("/", authenticate, getMatchs);
router.get("/:id", authenticate, getMatchById);
router.put("/:id", authenticate, authorize("admin", "commissaire"), validateMatch, updateMatch);
router.delete("/:id", authenticate, authorize("admin"), deleteMatch);
router.get("/:id/arbitres", authenticate, getMatchArbitres);

module.exports = router;
