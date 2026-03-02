const express = require("express");
const router = express.Router();
const authRoutes = require("./authRoutes");
router.use("/api/auth", authRoutes);

const parkingRoutes = require("./parkingRoutes");
router.use("/api/parking", parkingRoutes);

module.exports = router;
