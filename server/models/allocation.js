import mongoose from "mongoose";

const allocationSchema = mongoose.Schema(
  {
    studentEmail: { type: String, required: true },
    blockNo: { type: String, required: true },
    roomNo: { type: String, required: true },
    startDate: { type: Date, required: true },
  },
  { timestamps: true }
);

const Allocation = mongoose.model("Allocation", allocationSchema);

export default Allocation;

