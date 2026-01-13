const express = require("express");
const router = express.Router({mergeParams: true}); 
const wrapAsync= require("../utils/wrapAsync.js"); // use to handle error 
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { validateReview , isLoggedIn, isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/review.js");

// remove "/listings/:id/review" from all routes because it is common in all routes which is using in app.js file
//all the callbacks from all routes shifted to different folder which is controller
//review route
router.post("/" , isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

//Delete review route
router.delete("/:reviewId" ,isLoggedIn,isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;