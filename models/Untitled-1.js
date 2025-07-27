const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const reviewSchema = new Schema({
  comment: {
    type: String,
    required: true,
  },
  rating: {
    type:Number,          // ✅ Correct type
    min: 1,
    max: 5,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,     // ✅ No () — pass function reference
  },
});

module.exports = mongoose.model("Review", reviewSchema);
