if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const path = require("path");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const multer = require("multer");

const wrapAsync = require("./utils/wrapAsync");
const ExpressError = require("./utils/ExpressError");
const Listing = require("./models/listing");
const Review = require("./models/reviews");
const User = require("./models/user");
const { listingSchema, reviewSchema } = require("./schema");
const userRouter = require("./routes/user");
const { isLoggedIn, isOwner } = require("./middleware");
const { storage, cloudinary } = require("./cloudConfig"); // Optional Cloudinary deletion
const upload = multer({ storage });

const app = express();

// MongoDB connection
const dbUrl = process.env.ATLASDB_URL;
mongoose.connect(dbUrl, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.error("❌ Mongo Error:", err));

// App configuration
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// Session store configuration
const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600, // seconds
});

store.on("error", () => {
  console.log("Error in Mongo session store");
});

const sessionOptions = {
  store,
  secret: process.env.SECRET || process.env.SECRET1,
  resave: false,
  saveUninitialized: true,
};

app.use(session(sessionOptions));
app.use(flash());

// Passport configuration
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Flash middleware
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});

// Routes
app.use("/", userRouter);

// Validation Middlewares
const validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body);
  if (error) throw new ExpressError(400, error.details.map(e => e.message).join(", "));
  next();
};

const validateReview = (req, res, next) => {
  const { error } = reviewSchema.validate(req.body);
  if (error) throw new ExpressError(400, error.details.map(e => e.message).join(", "));
  next();
};

// Flash test route
app.get("/flash-test", (req, res) => {
  req.flash("success", "Success flash triggered!");
  req.flash("error", "Error flash triggered!");
  res.redirect("/");
});

// Listings Routes

// Index
app.get("/listings", isLoggedIn, wrapAsync(async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
}));

// New
app.get("/listings/new", isLoggedIn, (req, res) => {
  res.render("listings/new.ejs");
});

// Create
app.post("/listings", isLoggedIn, upload.single("image"), wrapAsync(async (req, res) => {
  const { path: url, filename } = req.file;
  const listingData = req.body.listing;
  listingData.owner = req.user._id;
  listingData.image = { url, filename };

  const newListing = new Listing(listingData);
  await newListing.save();
  req.flash("success", "Listing created!");
  res.redirect("/listings");
}));

// Show
app.get("/listings/:id", isLoggedIn, wrapAsync(async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");

  if (!listing) {
    req.flash("error", "Listing not found.");
    return res.redirect("/listings");
  }

  res.render("listings/show.ejs", { listing });
}));

// Edit
app.get("/listings/:id/edit", isLoggedIn, wrapAsync(async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/edit.ejs", { listing });
}));

// Update
app.put("/listings/:id", isLoggedIn, isOwner, upload.single("image"), validateListing, wrapAsync(async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing }, { new: true });

  if (req.file) {
    // Optional: Delete old image from Cloudinary
    if (listing.image && listing.image.filename) {
      await cloudinary.uploader.destroy(listing.image.filename);
    }

    const { path: url, filename } = req.file;
    listing.image = { url, filename };
    await listing.save();
  }

  req.flash("success", "Listing updated!");
  res.redirect(`/listings/${id}`);
}));

// Delete
app.delete("/listings/:id", isLoggedIn, isOwner, wrapAsync(async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (listing.image && listing.image.filename) {
    await cloudinary.uploader.destroy(listing.image.filename); // Clean up Cloudinary
  }

  await Listing.findByIdAndDelete(req.params.id);
  req.flash("success", "Listing deleted!");
  res.redirect("/listings");
}));

// Reviews - Create
app.post("/listings/:id/reviews", isLoggedIn, validateReview, wrapAsync(async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  const review = new Review(req.body.review);
  review.author = req.user._id;
  await review.save();
  listing.reviews.push(review);
  await listing.save();
  req.flash("success", "Review added!");
  res.redirect(`/listings/${listing._id}`);
}));

// Reviews - Delete
app.delete("/listings/:id/reviews/:reviewId", isLoggedIn, wrapAsync(async (req, res) => {
  const { id, reviewId } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  req.flash("success", "Review deleted!");
  res.redirect(`/listings/${id}`);
}));

// 404 Not Found
app.use((req, res) => {
  res.status(404).send("Page Not Found");
});

// Global Error Handler
app.use((err, req, res, next) => {
  const { statusCode = 500, message = "Something went wrong!" } = err;
  res.status(statusCode).render("error.ejs", { err });
});

// Server Start
app.listen(8080, () => {
  console.log("🚀 Server is running on port 8080");
});
