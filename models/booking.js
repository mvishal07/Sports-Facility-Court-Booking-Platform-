
import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema;

const BookingSchema = new mongoose.Schema({
  user: {
    type: ObjectId,
    ref: "User",
    required: true
  },

  court: {
    type: ObjectId,
    ref: "Court",
    required: true
  },

  startTime: {
    type: Date,
    required: true
  },

  endTime: {
    type: Date,
    required: true
  },

  resources: {
    rackets: { type: Number, default: 0 },
    shoes: { type: Number, default: 0 },
    coach: {
      type: ObjectId,
      ref: "Coach",
      required: false
    }
  },

  status: {
    type: String,
    enum: ["confirmed", "cancelled"],
    default: "confirmed"
  },

  pricingBreakdown: {
    basePrice: Number,
    equipmentFee: Number,
    coachFee: Number,
    dynamicFees: [
      {
        ruleApplied: String,
        amount: Number
      }
    ],
    total: Number
  }

}, { timestamps: true });

export default mongoose.model("Booking", BookingSchema);
