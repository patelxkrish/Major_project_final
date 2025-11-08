const listing = require("./models/listing.js");
const { listingSchema } = require("./schema.js");
const ExpressError = require("./utils/ExpressError.js");
const { reviewSchema } = require("./schema.js");
const review = require("./models/review.js");

module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    //url
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "you must be logged in to create listing");
    return res.redirect("/login");
  }
  next();
};
module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};
module.exports.isOwner = async (req, res, next) => {
  // First, find the listing
  let { id } = req.params;
  let check = await listing.findById(id);
  if (!check) {
    req.flash("error", "Listing not found");
    return res.redirect("/listing");
  }

  // Check ownership
  if (!check.owner._id.equals(res.locals.currUser._id)) {
    req.flash("error", "Permission Denied");
    return res.redirect("/listing");
  }
  next();
};
module.exports.validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};
module.exports.validatereview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);

  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

module.exports.isReviewAuthor = async (req, res, next) => {
  const { reviewId } = req.params;
  const foundReview = await review.findById(reviewId);
  if (!foundReview) {
    req.flash("error", "Review not found");
    return res.redirect("back");
  }
  if (!foundReview.author.equals(res.locals.currUser._id)) {
    req.flash("error", "Permission Denied");
    return res.redirect("back");
  }
  next();
};
