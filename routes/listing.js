const express = require("express");
const router = express.Router();
const wrapasync = require("../utils/wrapasync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware");
const Listing = require("../controllers/listing");

const multer = require("multer");
const { storage } = require("../cloudConfig");
const upload = multer({ storage });

//new
router.get("/new", isLoggedIn, Listing.new);

//edit
router.get("/:id/edit", isLoggedIn, isOwner, wrapasync(Listing.edit));
router.route("/").get(wrapasync(Listing.index)).post(
  isLoggedIn,
  upload.single("listing[image]"),
  validateListing,

  wrapasync(Listing.create)
);

router
  .route("/:id")
  .get(wrapasync(Listing.show))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,

    wrapasync(Listing.update)
  )
  .delete(isLoggedIn, isOwner, wrapasync(Listing.delete));

module.exports = router;
