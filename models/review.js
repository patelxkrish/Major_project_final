const { number, date } = require("joi");
const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const revieSchema = new Schema({
  comment: { type: String },
  rating: {
    type: Number,
    min: 1,
    max: 5,
  },
  createdAt: {
    type: Date,
    Default: Date.now(),
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});
module.exports = mongoose.model("review", revieSchema);
