const listing = require("../models/listing.js");
const review = require("../models/review.js");

module.exports.create = async (req, res) => {
  let addlisting = await listing.findById(req.params.id);
  let newreview = new review(req.body.review);
  newreview.author = req.user._id;
  addlisting.reviews.push(newreview);
  await newreview.save();
  await addlisting.save();
  req.flash("success", "New Review Created");
  res.redirect(`/listing/${addlisting._id}`);
};

module.exports.delete = async (req, res) => {
  let { id, reviewId } = req.params;
  await listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await review.findByIdAndDelete(reviewId);
  req.flash("success", " Review Deleted");
  res.redirect(`/listing/${id}`);
};
