const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapasync = require("../utils/wrapasync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");
const Usercontroller = require("../controllers/user");

router
  .route("/signup")
  .get((req, res) => {
    res.render("users/signup");
  })
  .post(wrapasync(Usercontroller.signup));
router
  .route("/login")
  .get((req, res) => {
    res.render("users/login");
  })
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    wrapasync(Usercontroller.login)
  );

router.get("/logout", Usercontroller.logout);
module.exports = router;
