const express = require("express");
const router = express.Router(); 
const wrapAsync= require("../utils/wrapAsync.js"); // use to handle error 
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const bookingController = require('../controllers/booking.js');


// multer is used tp store different files such as jpeg, pdf etc.
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });
 
//wrapAsync defines in utils folder which is used to describe errors
//isLoggedIn method use to login every time when we want to change anything
// validateListing use for schema error validation
// by isOwner only owner of listing can edit or delete or update listing 
// remove "/listings" from all routes because it is common in all routes which is using in app.js file
//all the callbacks from all routes shifted to different folder which is controller
//route use to combine all the same routes here index route and create route combines

router.route("/")
    .get(wrapAsync(listingController.index))
    .post(isLoggedIn,  upload.single('listing[image]'), validateListing, wrapAsync(listingController.createListing));
    
// new form
router.get("/new" , isLoggedIn, listingController.renderNewForm);

//here show route update and destroy route combines
router.route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(isLoggedIn , isOwner, upload.single('listing[image]'), validateListing, wrapAsync(listingController.updateListing))
    .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

//edit route
router.get("/:id/edit" ,isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

// router.get('/:id/booking',isLoggedIn, isOwner, wrapAsync(bookingController.getBookings));

module.exports= router;