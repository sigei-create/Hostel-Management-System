import mongoose from "mongoose";

const paymentSchema = mongoose.Schema(
  {
    studentEmail: { type: String, required: true },
    amount: { type: Number, required: true },
    date: { type: Date, required: true },
    status: { type: String, required: true }, // e.g. "Paid", "Pending"
  },
  { timestamps: true }
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
