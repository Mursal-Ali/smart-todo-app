const express = require("express");
const router = express.Router();

const { updateTheme, updateProfile } = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

router.patch("/theme", authMiddleware, updateTheme);

router.patch("/profile", authMiddleware, updateProfile);

module.exports = router;
