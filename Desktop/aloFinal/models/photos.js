const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/alo");

const userSchema = mongoose.Schema({
    img:String,
    dec:String
    
});

module.exports= mongoose.model("photos",userSchema);