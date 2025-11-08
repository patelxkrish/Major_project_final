const Listing = require("../models/listing");

module.exports.index = async (req, res) => {
  const alllisting = await Listing.find({});
  res.render("listings/index", { alllisting });
};

module.exports.new = async (req, res) => {
  res.render("listings/new");
};

module.exports.create = async (req, res, next) => {
  let url = req.file.path;
  let filename = req.file.filename;
  const newlisting = new Listing(req.body.listing);
  newlisting.owner = req.user._id;
  newlisting.image = { url, filename };
  await newlisting.save();
  req.flash("success", "New Listing Created");
  res.redirect("/listing");
};

module.exports.edit = async (req, res) => {
  let { id } = req.params;
  const foundlisting = await Listing.findById(id);
  if (!foundlisting) {
    req.flash("error", "Listing Was Not Exist");
    return res.redirect("/listing");
  }
  let original_img = foundlisting.image.url;
  original_img = original_img.replace("/upload", "/upload/h_300,w_250");
  res.render("listings/edit", { listing: foundlisting, original_img });
};

module.exports.show = async (req, res) => {
  let { id } = req.params;
  const foundlisting = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  if (!foundlisting) {
    req.flash("error", "Listing Was Not Exist");
    return res.redirect("/listing");
  }
  res.render("listings/show", { listing: foundlisting });
};

module.exports.update = async (req, res) => {
  let { id } = req.params;
  let data = req.body.listing;

  // Convert image string to object
  if (typeof data.image === "string") {
    data.image = {
      url: data.image,
      filename: data.image.split("/").pop() || "default",
    };
  }

  let listing = await Listing.findByIdAndUpdate(id, data, {
    runValidators: true,
  });
  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save();
  }

  req.flash("success", "Listing Updated");
  res.redirect("/listing");
};

module.exports.delete = async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success", " Listing Deleted");
  res.redirect("/listing");
};
