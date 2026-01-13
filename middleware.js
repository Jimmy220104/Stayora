const Listing = require("./models/listing");
const ExpressError= require("./utils/ExpressErr.js"); //use to handle error
const {listingSchema, reviewSchema} = require("./schema.js"); //this file is used to validate error in schema and custom errors 
const Review = require("./models/review.js");

//isLoggedIn method use to login every time when we want to change anything
//isAuthenticated() method checks that user is logged in or not if not then it renders login form
module.exports.isLoggedIn = (req, res, next)=>{
    if(!req.isAuthenticated()){    
        req.session.redirectUrl = req.originalUrl;   
        req.flash("error", "you must be logged in to create listing");
        return res.redirect("/login");
    }
    next();
}

// before using redirectUrl if we create listing then we have to login first after that we directly redirect to all listings page
// redirectUrl means i.e if we create listing then we have to login first after that we directly redirect to that create listing page
module.exports.saveRedirectUrl = (req, res, next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

//  by equals method only owner of listing can edit or delete or update listing 
module.exports.isOwner = async(req, res, next)=>{
    const { id } = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currUser._id)){
        req.flash("error" , "you are not owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

// for  schema error validation
module.exports.validateListing = (req, res, next)=>{
    let {error} = listingSchema.validate(req.body);    
    if(error){
        let errMsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(404, errMsg);
    }        
    next();       
};

// for  schema error validation
module.exports.validateReview = (req, res, next)=>{
    let {error} = reviewSchema.validate(req.body);    
    if(error){
        let errMsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(404, errMsg);
    }        
    next();       
}

module.exports.isReviewAuthor = async(req, res, next)=>{
    const { id, reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error" , "you are not author of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
}