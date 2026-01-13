const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");


main()
    .then(()=>{
    console.log("db was connected");
}).catch((err)=>{clear
    console.log(err);
})

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/Stayora");
}

const initDb = async()=>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj , owner: "68bad7b89b5ce4d425f41d82", geometry: {
            type: "Point",
            coordinates: [ 72.88261000, 19.07283000 ] // Default coordinates, update as needed
        }}));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
}
initDb();