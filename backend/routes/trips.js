const express = require("express");
const { createTrip, getTrips, deleteTrip } = require("../controllers/tripController");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

// ✅ Create new trip (Admin only)
router.post("/", protect, admin, createTrip);

// ✅ Get all trips
router.get("/", getTrips);

// ✅ Delete a trip (Admin only)
router.delete("/:id", protect, admin, deleteTrip);

module.exports = router;
