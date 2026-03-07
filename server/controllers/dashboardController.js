import asyncHandler from "express-async-handler";
import User from "../models/user.js";
import Student from "../models/student.js";
import Room from "../models/room.js";
import Allocation from "../models/allocation.js";
import Payment from "../models/payment.js";

// @desc    Get admin dashboard summary
// @route   GET /api/dashboard/summary
// @access  Private/Admin
export const getAdminDashboardSummary = asyncHandler(async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const occupiedRooms = await Room.countDocuments({ status: "Occupied" });
    const availableRooms = await Room.countDocuments({ status: "Available" });
    const allocationsCount = await Allocation.countDocuments();
    const paidPayments = await Payment.countDocuments({ status: "Paid" });
    const pendingPayments = await Payment.countDocuments({ status: "Pending" });

    res.json({
      totalStudents,
      occupiedRooms,
      availableRooms,
      allocationsCount,
      paidPayments,
      pendingPayments,
    });
  } catch (error) {
    console.error("Error fetching admin summary:", error.message);
    res.status(500).json({
      message: "Error fetching admin summary",
      error: error.message,
    });
  }
});

// @desc    Get student dashboard summary
// @route   GET /api/dashboard/student-summary
// @access  Private
export const getStudentDashboardSummary = asyncHandler(async (req, res) => {
  try {
    // Find the logged-in student by user ID
    const student = await User.findById(req.user._id).select("-password");

    if (!student) {
      res.status(404);
      throw new Error("Student not found");
    }

    // Optionally fetch related room/payment info
    const room = await Room.findOne({ student: student._id });
    const payment = await Payment.findOne({ student: student._id }).sort({ createdAt: -1 });

    res.json({
      name: student.name,
      email: student.email,
      roomNo: room ? room.roomNo : null,
      paymentStatus: payment ? payment.status : "No payment record",
    });
  } catch (error) {
    console.error("Error fetching student summary:", error.message);
    res.status(500).json({
      message: "Error fetching student summary",
      error: error.message,
    });
  }
});

