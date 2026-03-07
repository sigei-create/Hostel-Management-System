import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    blockNo: { type: String, required: true }, // e.g. Block A, Block B
    roomNo: { type: Number, required: true, unique: true }, // numeric room number
    capacity: { type: Number, default: 1 }, // how many students can fit
    occupants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student", // references Student model
      },
    ],
    status: {
      type: String,
      enum: ["Available", "Partially Occupied", "Occupied"],
      default: "Available",
    },
  },
  { timestamps: true }
);

// Middleware: update status automatically based on occupants vs capacity
roomSchema.pre("save", function (next) {
  if (this.occupants.length === 0) {
    this.status = "Available";
  } else if (this.occupants.length < this.capacity) {
    this.status = "Partially Occupied";
  } else {
    this.status = "Occupied";
  }
  next();
});

const Room = mongoose.model("Room", roomSchema);

export default Room;

