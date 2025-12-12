
import mongoose from "mongoose";

const PricingRuleSchema = new mongoose.Schema({
  ruleName: {
    type: String,
    required: true
  },

  ruleType: {
    type: String,
    enum: [
      "weekend",      
      "peakHour",    
      "courtType",    
      "flatFee",   
      "multiplier"    
    ],
    required: true
  },

  condition: {
    day: { type: [Number] },            // 0=Sun, 6=Sat
    startHour: Number,
    endHour: Number,
    courtType: String                   // indoor/outdoor
  },

  effect: {
    surcharge: Number,                  // +50
    multiplier: Number                  // x1.25
  },

  isActive: {
    type: Boolean,
    default: true
  }

}, { timestamps: true });

export default mongoose.model("PricingRule", PricingRuleSchema);
