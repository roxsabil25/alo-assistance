const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/alo");

const userSchema = mongoose.Schema({
    image:String,
    title:String,
    dec:String,
    date:String
});

module.exports= mongoose.model("story",userSchema);