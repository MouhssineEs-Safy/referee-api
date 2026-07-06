const express = require("express");
const { register, login, getProfile } = require("../controllers/auth.controller");
const { authenticate, authorize } = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/register", authenticate, authorize("admin"), register);
router.post("/login", login);
router.get("/me", authenticate, getProfile);

module.exports = router;
