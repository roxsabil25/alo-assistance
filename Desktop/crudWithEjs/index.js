const express = require('express');
const path = require('path');
const app = express();
const userModel = require('./models/userl')

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));


app.get('/', (req,res)=>{
    res.render("index")
});

app.post('/create', async (req,res)=>{
    let {name,email,image,title} = req.body;
 let createdUser=   await userModel.create({
       name,
       email,
       image,
       title
    })
    res.redirect('/read')
});
app.get('/read', async (req,res)=>{
let users=  await userModel.find()
    res.render("read",{users});
});

app.get('/delete/:id', async (req,res)=>{
let users=  await userModel.findOneAndDelete({_id: req.params.id})
    res.redirect('/read');
    console.log(`Your Account is Dlt ${users.name}`);
    
});

app.get('/update/:userid', async (req,res)=>{
let user=  await userModel.findOne({_id:req.params.userid})
// console.log(user.name);

 res.render("edit",{user});
});


app.post('/update/:id', async (req,res)=>{
    let {name,email,image,title} = req.body
let user =   await userModel.findOneAndUpdate({_id:req.params.id},{name,email,image,title}, { new: true });

// console.log(req.params.id);
res.redirect('/read')

});







app.listen(3000,()=>{
    console.log("running");
});