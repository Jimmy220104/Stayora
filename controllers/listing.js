const Listing = require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async(req , res)=>{
    const allListings = await Listing.find({});
    res.render("listing/index.ejs" , {allListings});
}

module.exports.renderNewForm = (req,res)=>{
     res.render("listing/new.ejs");
};

module.exports.showListing = async(req , res)=>{
    let {id}= req.params;
    const listing = await Listing.findById(id).populate({path: "review" , populate:{path: "author"}}).populate("owner");  // populate use for display data of reviews
    if(!listing){
        req.flash("error" , "listing you find for doesn't exist!"); 
        return res.redirect("/listings");
    }
    res.render("listing/show.ejs" , {listing}); 
};

module.exports.createListing = async(req , res, next )=>{ 
    
    //this logic is to display longitude and latitude
    let response = await geocodingClient.forwardGeocode({
    query: req.body.listing.location,
    limit: 1,
    })
    .send()
    
    let url = req.file.path;
    let filename = req.file.filename;
    console.log(url, ".." , filename);
     // const{title, description, price, image, location, country} = req.body;
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = {url, filename};
    newListing.geometry = response.body.features[0].geometry; //for store longitude and latitude
    let saveListing = await newListing.save();
    console.log(saveListing);
    req.flash("success" , "new listing created");  //success is the key that uses in app.js to display message
    res.redirect("/listings");
    next();
};

module.exports.renderEditForm = async(req , res)=> {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error" , "listing you find for doesn't exist!"); 
        return res.redirect("/listings");
    }
    //this logic use to display original image 
    let originalImageUrl = listing.image.url;
    //replace method change original img into 250 width image
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250"); 
    res.render("listing/edit.ejs" , {listing , originalImageUrl});
};

module.exports.updateListing = async(req, res)=>{
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id , {...req.body.listing});

    //using typeOf to check value of variable that is whether undefined or not
    //logic behind this condition is to check that file is exist or not in database if not exist then it display undefined
    if(typeof req.file !== "undefined"){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {url, filename};
    await listing.save();
    }
    req.flash("success" , " listing updated");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async(req , res)=>{
    let {id} = req.params;
    let deletedChat = await Listing.findByIdAndDelete(id);
    console.log(deletedChat);
    req.flash("success" , " listing deleted");
    res.redirect("/listings");
};

