const express = require('express');
const path = require('path')
const app = express();
const updatsStory = require("./models/updats");
const photos = require("./models/photos");


app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));

app.get('/', async (req,res)=>{
let storys=  await updatsStory.find()
    res.render("index",{storys});
});

app.get('/create', async (req,res)=>{
    let storys=  await updatsStory.find()
    res.render("create",{storys})
    
    
});

app.post('/create', async (req,res)=>{
    let {image,title,dec,date} = req.body;
 let createdUser=   await updatsStory.create({
      image,
      title,
      dec,
      date
    });
    res.redirect('/')
});

app.get('/donet',(req,res)=>{
    res.render('donet')
})
app.get('/delete/:id', async (req,res)=>{
let users=  await updatsStory.findOneAndDelete({_id:req.params.id})
    res.redirect('/');
    console.log(`Your Account is Dlt ${users.name}`);
    
});


app.get('/dltphoto/:id', async (req,res)=>{
    let pic = await photos.findOneAndDelete({_id:req.params.id})
    res.redirect('/photos');
})

app.get('/create/photos', async (req,res)=>{
    let pic=  await photos.find()
    res.render("createphoto",{pic})
    
    
});

app.post('/create/photos', async (req,res)=>{
    let {img,dec} = req.body;
 let createdUser=   await photos.create({
        img,
        dec
      
    });
    res.redirect('/photos')
});

app.get('/photos', async (req,res)=>{
let pic = await photos.find()
    res.render("photos",{pic});
     
});


app.get('/about', async (req,res)=>{

    res.render("about");
     
});

app.get('/team', async (req,res)=>{

    res.render("team");
     
});

app.get('/polices', async (req,res)=>{

    res.render("policy");
     
});

app.get('/programs', async (req,res)=>{

    res.render("program");
     
});


app.listen(3000,function(){
    console.log("running");
    
});

