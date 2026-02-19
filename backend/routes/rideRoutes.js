const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { createRide } = require("../controllers/rideController");

// rider creates ride
router.post("/create", authMiddleware, createRide);

module.exports = router;
