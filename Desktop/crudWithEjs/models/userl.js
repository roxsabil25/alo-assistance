const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/practic");

const userSchema = mongoose.Schema({
    name:String,
    email:String,
    image:String,
    title:String
});

module.exports= mongoose.model("user",userSchema);