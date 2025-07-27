// // const express = require("express");
// // const app = express();
// // const mongoose = require("mongoose");
// // const Listing = require("./models/listing.js");
// // const path = require("path");
// // const methodOverride = require("method-override");
// // const ejsMate = require("ejs-mate");
// // const wrapAsync = require("./utils/wrapAsync.js");
// // const ExpressError = require("./utils/ExpressError.js");
// // const { listingSchema, reviewSchema } = require("./schema.js");
// // const Review = require("./models/reviews.js");



// // // MongoDB Connection
// // const mongo_url = "mongodb://127.0.0.1:27017/newWanderlust";

// // main()
// //   .then(() => console.log("Connected to DB"))
// //   .catch((err) => console.log("Connection error:", err));

// // async function main() {
// //   await mongoose.connect(mongo_url);
// // }

// // // App Config
// // app.set("view engine", "ejs");
// // app.set("views", path.join(__dirname, "views"));
// // app.engine("ejs", ejsMate);

// // app.use(express.urlencoded({ extended: true }));
// // app.use(methodOverride("_method"));
// // app.use(express.static(path.join(__dirname, "public")));

// // // Root Route
// // app.get("/", (req, res) => {
// //   res.send("Hi, I am root");
// // });


// // const validatelisting = (req,res,next) => {
// //   let{error} = listingSchema.validate(req.body);
  
// //   if(error) {
// //     let errMsg = error.details.map((el) => el.message).join(",");
// //      throw new ExpressError (400,errMsg);
// //   }else{
// //     next();
// //   }
// // };


// // const validateReview = (req,res,next) => {
// //   let{error} = reviewSchema.validate(req.body);
  
// //   if(error) {
// //     let errMsg = error.details.map((el) => el.message).join(",");
// //      throw new ExpressError (400,errMsg);
// //   }else{
// //     next();
// //   }
// // };


// // // INDEX Route
// // app.get("/listings", wrapAsync(async (req, res) => {
// //   const allListings = await Listing.find({});
// //   res.render("index.ejs", { allListings });
// // }));

// // // NEW Route
// // app.get("/listings/new", (req, res) => {
// //   res.render("listings/new.ejs");
// // });

// // // CREATE Route
// // app.post("/listings",  validatelisting,wrapAsync(async (req, res,next) => {
// //   // if(!req.body.listing){
// //   //   throw new ExpressError(400,"Send Valid Data for listing");
// //   // }
// //   // let result = listingSchema.validate(req.body);
// //   // console.log(result);
// //   const newListing = new Listing(req.body.listing);
// //   //  if(!newListing.title){
// //   //   throw new ExpressError(400,"Title is missing");
// //   // }

// //   //  if(!newListing.description){
// //   //   throw new ExpressError(400,"description is missing");
// //   // }

  
// //   //  if(!newListing.location){
// //   //   throw new ExpressError(400," is missing");
// //   // }
// //   await newListing.save();
// //   res.redirect("/listings");
// // }));

// // // SHOW Route
// // // SHOW Route
// // app.get("/listings/:id", wrapAsync(async (req, res) => {
// //   const { id } = req.params;
// //   const listing = await Listing.findById(id).populate("reviews"); // <-- add .populate()
// //   res.render("listings/show.ejs", { listing });
// // }));

// // // EDIT Route
// // app.get("/listings/:id/edit", wrapAsync(async (req, res) => {
// //   const { id } = req.params;
// //   const listing = await Listing.findById(id);
// //   res.render("listings/edit.ejs", { listing });
// // }));

// // // UPDATE Route
// // app.put("/listings/:id", wrapAsync(async (req, res) => {
// //   const { id } = req.params;
// //   await Listing.findByIdAndUpdate(id, req.body.listing, {
// //     runValidators: true,
// //     new: true,
// //   });
// //   res.redirect(`/listings/${id}`);
// // }));

// // // DELETE Route
// // app.delete("/listings/:id", wrapAsync(async (req, res) => {
// //   const { id } = req.params;
// //   await Listing.findByIdAndDelete(id);
// //   res.redirect("/listings");
// // }));

// // // 404 handler
// // app.use((req, res) => {
// //   res.status(404).send("Page not found");
// // });
// // // Global error handler
// // app.use((err, req, res, next) => {
// //   const { statusCode = 500, message = "Something went wrong!" } = err;
// //   res.status(statusCode).render("error.ejs", { err });
// // });


// // //Review
// // //Poast Route
// // // REVIEW - CREATE
// // app.post("/listings/:id/reviews", validateReview,wrapAsync(async (req, res) => {
// //   const listing = await Listing.findById(req.params.id);
// //   const newReview = new Review(req.body.review);
// //   await newReview.save();

// //   listing.reviews.push(newReview);
// //   await listing.save();

// //   console.log("✅ New review saved");
// //   res.redirect(`/listings/${listing._id}`);
// // }));



// // // Start server
// // app.listen(8080, () => {
// //   console.log("Server is listening on port 8080");
// // });



























// const express = require("express");
// const app = express();
// const router = express.Router({mergeParams :true});
// const mongoose = require("mongoose");
// const Listing = require("./models/listing.js");
// const Review = require("./models/reviews.js");
// const path = require("path");
// const methodOverride = require("method-override");
// const ejsMate = require("ejs-mate");
// const wrapAsync = require("./utils/wrapAsync.js");
// const ExpressError = require("./utils/ExpressError.js");
// const { listingSchema, reviewSchema } = require("./schema.js");
// //const reviews = require("./models/reviews.js");
// const session = require("express-session");
// const flash = require("connect-flash");
// const passport = require("passport");
// const LocalStrategy = require("passport-local");
// const User = require("./models/user.js");
// //const router = express.Router();
// const userRouter = require("./routes/user.js");
// const { closeDelimiter } = require("ejs");
// const { isLoggedIn, isOwner } = require("./middleware"); // ✔️ Destructures the function from exports





// // MongoDB Connection
// const mongo_url = "mongodb://127.0.0.1:27017/newWanderlust";
// main()
//   .then(() => console.log("✅ Connected to DB"))
//   .catch((err) => console.log("❌ DB Connection Error:", err));

// async function main() {
//   await mongoose.connect(mongo_url);
// }

// // App Config
// app.engine("ejs", ejsMate);
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));
// app.use(express.urlencoded({ extended: true }));
// app.use(methodOverride("_method"));
// app.use(express.static(path.join(__dirname, "public")));




// const sessionOptions ={ 
//   secret: "mysupersecretcode",
//   resave : false,
//   saveUninitialized : true,
// };



// // Root Route
// app.get("/", (req, res) => {
//   res.send("Hi, I am root");
// });




// app.use(session(sessionOptions));
// app.use(flash());

// app.use(passport.initialize());
// app.use(passport.session());
// passport.use(new LocalStrategy(User.authenticate()));

// passport.serializeUser(User.serializeUser());
// passport.deserializeUser(User.deserializeUser());





// app.use((req, res, next) => {
//   res.locals.success = req.flash("success") || "";
//   res.locals.error = req.flash("error") || "";
//   res.locals.currUser = req.user;
//   next();
// });


// app.use("/",userRouter);

// // Validate Listing
// const validateListing = (req, res, next) => {
//   const { error } = listingSchema.validate(req.body);
//   if (error) {
//     const errMsg = error.details.map((el) => el.message).join(", ");
//     throw new ExpressError(400, errMsg);
//   } else {
//     next();
//   }
// };

// // Validate Review
// const validateReview = (req, res, next) => {
//   const { error } = reviewSchema.validate(req.body);
//   if (error) {
//     const errMsg = error.details.map((el) => el.message).join(", ");
//     throw new ExpressError(400, errMsg);
//   } else {
//     next();
//   }
// };


// // app.get("/demouse",async (req,res) =>{
// //   let fakeUser = new User({
// //     email : "Student@gmail.com",
// //     username : "Delta-Student",
// //   });
// //   let registerUser = await User.register(fakeUser,"helloword");
// //   res.send(registerUser);
// // });

// app.get("/flash-test", (req, res) => {
//   req.flash("success", "You have successfully triggered a success flash!");
//   req.flash("error", "This is a sample error flash!");
//   res.redirect("/");
// });




// // LISTINGS ROUTES
// app.get("/listings",isLoggedIn, wrapAsync(async (req, res) => {
//   const allListings = await Listing.find({});
//   res.render("index.ejs", { allListings });
// }));

// app.get("/listings/new", isLoggedIn, (req, res) => {
//   res.render("listings/new.ejs");
// });

// app.post("/listings", isLoggedIn,validateListing, wrapAsync(async (req, res) => {
//   const newListing = new Listing(req.body.listing);
//   newListing.owner = req.user._id;
//   await newListing.save();
//   req.flash("success","New Listing Created!");
//   res.redirect("/listings");
// }));

// //SHOW ROUTE

// app.get("/listings/:id",isLoggedIn, wrapAsync(async (req, res) => {
//   const { id } = req.params;
//   const listing = await Listing.findById(id).populate({ path : "reviews", populate : {path : "author",}, }).populate("owner");
//   if(!listing){
//     req.flash("error","Listing you request for does not exist!");
//     res.redirect("/listings");
//   }
//   console.log(listing);
//   res.render("listings/show.ejs", { listing });
// }));

// app.get("/listings/:id/edit",isLoggedIn, wrapAsync(async (req, res) => {
//   const { id } = req.params;
//   const listing = await Listing.findById(id);
//   res.render("listings/edit.ejs", { listing });
// }));


// app.put("/listings/:id", isLoggedIn,isOwner, validateListing, wrapAsync(async (req, res) => {
//   let {id} = req.params;
//   await Listing.findByIdAndUpdate(id, { ...req.body.listing });
//   req.flash("success", "Listing updated successfully!");
//   res.redirect(`/listings/${id}`);
// }));


// app.delete("/listings/:id",isLoggedIn,isOwner, wrapAsync(async (req, res) => {
//   const { id } = req.params;
//   await Listing.findByIdAndDelete(id);
//   res.redirect("/listings");
// }));

// // REVIEW - CREATE
// app.post("/listings/:id/reviews", isLoggedIn,validateReview, wrapAsync(async (req, res) => {
//   const listing = await Listing.findById(req.params.id);
//   const newReview = new Review(req.body.review);
//   await newReview.save();
//   listing.reviews.push(newReview);
//   await listing.save();
//   req.flash("success","New Review Created!");

//   res.redirect(`/listings/${listing._id}`);
// }));


// //DELETE Review Route
// app.delete("/listings/:id/reviews/:reviewId", isLoggedIn, wrapAsync(async(req,res,next) =>{
//   let {id,reviewId} = req.params;
//   await Listing.findByIdAndUpdate(id,{$pull: {reviews : reviewId}});
//   await Review.findByIdAndDelete(reviewId);
//   req.flash("success","Listing Deleted!");

//   res.redirect(`/listings/${id}`);
// })
// );


// // 404 handler
// app.use((req, res) => {
//   res.status(404).send("Page not found");
// });

// // Global error handler
// app.use((err, req, res, next) => {
//   const { statusCode = 500, message = "Something went wrong!" } = err;
//   res.status(statusCode).render("error.ejs", { err });
// });

// // Start server
// app.listen(8080, () => {
//   console.log("Server is listening on port 8080");
// });
 
if(process.env.NODE_ENV != "production"){
require ("dotenv").config();
}
 
console.log(process.env.SECRET);

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const path = require("path");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const MongoStore = require("connect-mongo");

const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const wrapAsync = require("./utils/wrapAsync");
const ExpressError = require("./utils/ExpressError");

const Listing = require("./models/listing");
const Review = require("./models/reviews");
const User = require("./models/user");
const { listingSchema, reviewSchema } = require("./schema");
const userRouter = require("./routes/user");
const { isLoggedIn, isOwner } = require("./middleware");
const {storage} = require("./cloudConfig.js");
const  multer = require('multer');
 const upload = multer({ storage });


// MongoDB connection
// mongoose.connect("mongodb://127.0.0.1:27017/newWanderlust")
 const dbUrl = process.env.ATLASDB_URL;
 mongoose.connect(dbUrl,{
  useNewUrlParser :true,
   useUnifiedTopology: true,
})
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ Mongo Error:",err ));



// App configuration
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));



const store  = MongoStore.create({
  mongoUrl : dbUrl,
  crypto :{
   secret : process.env.SECRET,
  },
  touchAfter: 24 * 3600,
});

store.on("error",() =>{
 console.log("Error in mongo  session store");
});


const sessionOptions = {
  store,
  secret: process.env.SECRET,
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

// Validation Middleware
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

// // Home route
// app.get("/", (req, res) => {
//   res.send("Hi, I am root");
// });

// Flash test
app.get("/flash-test", (req, res) => {
  req.flash("success", "Success flash triggered!");
  req.flash("error", "Error flash triggered!");
  res.redirect("/");
});

// Listings Routes

// Index
app.get("/listings", isLoggedIn, upload.single("image"),wrapAsync(async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
  
}));
// app.post("/listings",  isLoggedIn, (req, res) => {
//   console.log(req.body); // text fields like title, description, etc.
//   //console.log(); // uploaded file metadata
//   res.send(req.file);
// });

app.post("/listings", upload.single("image"), isLoggedIn, wrapAsync(async (req, res) => {
  let  url = req.file.path;
  let filename = req.file.filename;
  console.log(url,"..", filename);
  const listingData = req.body.listing;
  listingData.owner = req.user._id;

 const newListing = new Listing(listingData);
  listingData.image = req.file.path; // or .filename
  newListing.image = {url,filename};
  await newListing.save();
  req.flash("success", "Listing created!");
  res.redirect("/listings");
}));




// New
app.get("/listings/new", isLoggedIn, (req, res) => {
  res.render("listings/new.ejs");
});

// Create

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
app.put("/listings/:id", isLoggedIn,upload.single("image"), isOwner, validateListing, wrapAsync(async (req, res) => {
  const { id } = req.params;
let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing }, { new: true });
  
  if( req.file) {
     let url = req.file.path;
  let filename = req.file.filename;
  listing.image ={url, filename};
  await listing.save();
 }
 req.flash("success", "Listing updated!");
  res.redirect(`/listings/${id}`);
}));

// Delete
app.delete("/listings/:id", isLoggedIn, isOwner, wrapAsync(async (req, res) => {
  await Listing.findByIdAndDelete(req.params.id);
  req.flash("success", "Listing deleted!");
  res.redirect("/listings");
}));

// Review - Create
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

// Review - Delete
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

