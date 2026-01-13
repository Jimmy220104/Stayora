const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");
const { schema } = require("./review");

const userSchema = new Schema({
    email:{
        type:String,
        required:true,
    },
});

//passportLocalMongoose automatically create username and password with 
// hashing and salting that's why we don't have to define it
userSchema.plugin(passportLocalMongoose);
module.exports =mongoose.model("User" , userSchema );