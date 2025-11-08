const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapasync = require("../utils/wrapasync.js");
const { isLoggedIn, isReviewAuthor, validatereview } = require("../middleware");
const Review = require("../controllers/review");
////reviews
//post rout
router.post("/reviews", validatereview, isLoggedIn, wrapasync(Review.create));

//delete
router.delete(
  "/reviews/:reviewId",
  isReviewAuthor,

  wrapasync(Review.delete)
);

module.exports = router;
