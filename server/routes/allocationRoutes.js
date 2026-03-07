import express from "express";
import Room from "../models/room.js";
import Student from "../models/student.js";

const router = express.Router();

// Allocate a student to the first available room
router.post("/allocate", async (req, res) => {
  try {
    const { studentId } = req.body;

    // Find student
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Find a room that is not full
    const room = await Room.findOne({
      $expr: { $lt: [{ $size: "$occupants" }, "$capacity"] },
    });

    if (!room) {
      return res.status(400).json({ message: "No available rooms" });
    }

    // Add student to room occupants
    room.occupants.push(student._id);
    await room.save();

    // Update student record with room info
    student.roomNo = room.roomNo;
    await student.save();

    res.json({
      message: `Student ${student.name} allocated to Room ${room.roomNo}`,
      room,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error allocating student" });
  }
});

export default router;

