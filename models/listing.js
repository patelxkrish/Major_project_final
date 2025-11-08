const mongoose = require("mongoose");
const { type } = require("os");
const { title } = require("process");
const review = require("./review");
const { object } = require("joi");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  image: {
    filename: String,
    url: {
      type: String,
      default: "https://cdn.wallpapersafari.com/44/55/kp50Ri.jpg",
      set: (v) =>
        v === "" ? "https://cdn.wallpapersafari.com/44/55/kp50Ri.jpg" : v,
    },
  },
  price: {
    type: Number,
  },
  location: {
    type: String,
  },
  country: {
    type: String,
  },
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "review",
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await review.deleteMany({ _id: { $in: listing.reviews } });
  }
});
const listing = mongoose.model("listing", listingSchema);

module.exports = listing;
