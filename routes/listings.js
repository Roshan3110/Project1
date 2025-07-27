const express = require("express");
const router = express.Router();

router.post("/", isLoggedIn, async (req, res) => {
  const listing = new Listing(req.body.listing); // listing.image should be a plain string URL
  listing.owner = req.user._id;
  await listing.save();
  req.flash("success", "Listing created!");
  res.redirect(`/listings/${listing._id}`);
});
