
import mongoose from "mongoose";

const CoachSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  expertise: {
    type: String,
    default: "General Coaching"
  },
  availability: {
    startHour: { type: Number, required: true }, 
    endHour: { type: Number, required: true }    
  },
  blockedSlots: [
    {
      startTime: Date,
      endTime: Date
    }
  ],
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

export default mongoose.model("Coach", CoachSchema);
