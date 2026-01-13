if(process.env.NODE_ENV != "production"){
    require('dotenv').config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const bookingRouter = require('./routes/booking');

const session = require("express-session");

const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");



app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));
app.use(express.urlencoded({ extended: true }));  // only url type data parse with this method
app.use(methodOverride("_method"));

app.engine("ejs" , ejsMate);
app.use(express.static( path.join(__dirname , "public")));

main()
    .then(()=>{
    console.log("db was connected");
}).catch((err)=>{
    console.log(err);
})

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/Stayora");
}

// app.get("/" , (req, res)=>{
//     res.send("working");
// })



const sessionOption = {
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie:{
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 total days in week 24 hours 60 mins 60 secs 1000 milliseconds
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    },
};
app.use(session(sessionOption));
app.use(flash());



//this two methods use for user's username and passwords
app.use(passport.initialize());
app.use(passport.session());

//authenticate use for login or signup for user
passport.use(new LocalStrategy(User.authenticate()));

//serialize use to store the info of user and deserialize use to unstore or remove info form session
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// we can't access req object directly in ejs for that we have to use locals cuz locals can be accessed in ejs
// flash uses to display alert message that display only once and after reload the page it is dis-appear
app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

// app.get("/demoUser" ,async (req, res)=>{
//     const fakeUser = new User({
//         Email: "student@gmail.com",
//         username: "student",
//     });
//     let registeredUser = await User.register(fakeUser , "helloworld");
//     res.send(registeredUser);
// });




//this method uses all listing and review routes from routes folder 
app.use("/listings" , listingRouter);
app.use("/listings/:id/review" , reviewRouter);
app.use("/" , userRouter);
app.use("/", bookingRouter);


//  app.all("*",(req, res, next)=>{
//     next(new ExpressError(404, "page not found"));
// })

//for handle error
app.use((err, req, res, next)=>{
    let{statusCode = 500, message = "something went wrong"} = err;
    res.render("listing/error.ejs", {message});
    // res.status(statusCode).send(message);
})

app.listen(3000 , ()=>{
    console.log("app is listening to port 3000");
}); 