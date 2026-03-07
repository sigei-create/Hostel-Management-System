import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import connectDB from "./config/mongoDBConfig.js";

import students from "./data/students.js";
import allocations from "./data/allocations.js";
import payments from "./data/payments.js";

import Student from "./models/student.js";
import Room from "./models/room.js";
import Allocation from "./models/allocation.js";
import Payment from "./models/payment.js";
import User from "./models/user.js";

// Load environment variables
dotenv.config({ path: path.resolve("./server/.env") });

// Connect to MongoDB
connectDB();

// Generate rooms across multiple blocks
const generateRooms = () => {
  const generated = [];

  // Block A: Rooms 1–50
  for (let i = 1; i <= 50; i++) {
    generated.push({
      blockNo: "A",
      roomNo: i,
      capacity: 2,
      status: "Available",
    });
  }

  // Block B: Rooms 51–100
  for (let i = 51; i <= 100; i++) {
    generated.push({
      blockNo: "B",
      roomNo: i,
      capacity: 3,
      status: "Available",
    });
  }

  // Block C: Rooms 101–150
  for (let i = 101; i <= 150; i++) {
    generated.push({
      blockNo: "C",
      roomNo: i,
      capacity: 4,
      status: "Available",
    });
  }

  return generated;
};

const importData = async () => {
  try {
    await Student.deleteMany();
    await Room.deleteMany();
    await Allocation.deleteMany();
    await Payment.deleteMany();
    await User.deleteMany();

    // Seed students, rooms, allocations, payments
    await Student.insertMany(students);

    const roomData = generateRooms();
    await Room.insertMany(roomData);

    await Allocation.insertMany(allocations);
    await Payment.insertMany(payments);

    // ✅ Seed admin user with plain password (hashed by pre-save hook)
    const adminUser = new User({
      name: "Admin User",
      email: "admin@example.com",
      password: "Admin123!", // plain text, will be hashed once by model
      isAdmin: true,
    });
    await adminUser.save();

    console.log("✅ All Data Imported (including Admin User)!");
    process.exit();
  } catch (error) {
    console.error(`❌ Error importing data: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Student.deleteMany();
    await Room.deleteMany();
    await Allocation.deleteMany();
    await Payment.deleteMany();
    await User.deleteMany();

    console.log("🗑️ All Data Destroyed!");
    process.exit();
  } catch (error) {
    console.error(`❌ Error destroying data: ${error.message}`);
    process.exit(1);
  }
};

// Run with: node server/seeder.js   → import data
// Run with: node server/seeder.js -d → destroy data
if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}










