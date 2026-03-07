import express from "express";
import Room from "../models/room.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Only admins can access this route
router.get("/", protect, admin, async (req, res) => {
  try {
    const rooms = await Room.find().populate("occupants", "name email");
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: "Error fetching rooms" });
  }
});

export default router;

