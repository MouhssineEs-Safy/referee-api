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

const { authenticate, authorize } = require("../middlewares/auth.middleware");

router.post("/", authenticate, authorize("admin", "commissaire"), validateArbitre, createArbitre);
router.get("/", authenticate, getArbitres);
router.get("/:id", authenticate, getArbitreById);
router.put("/:id", authenticate, authorize("admin", "commissaire"), validateArbitre, updateArbitre);
router.delete("/:id", authenticate, authorize("admin"), deleteArbitre);
router.get("/:id/matchs", authenticate, getArbitreMatchs);

module.exports = router;
