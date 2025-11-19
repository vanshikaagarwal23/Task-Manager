const express=require('express');
const path=require('path');
const fs=require('fs');
// const ejs=require("ejs")
const app=express();

app.set('view engine','ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"views")));

app.get('/',(req,res)=>{
    fs.readdir(`./files`,function(err,files){
        res.render('index.ejs',{files:files});
    })
    
    // res.end('hello world');
})
app.post('/create',(req,res)=>{
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`,`${req.body.details}`, (err) => {
        res.redirect("/");
    })
})
app.get("/file/:filename",(req,res)=>{
    fs.readFile(`./files/${req.params.filename}`,"utf-8",(err,filedata)=>{
        res.render("show.ejs",{filename: req.params.filename, filedata: filedata});
    })
})
app.get('/edit/:newname',(req,res)=>{
    // fs.writeFile(`./files/${req.params.newname}`)
    res.render("edit",{filename: req.params.newname});
})
app.post('/edit',(req,res)=>{
    fs.rename(`./files/${req.body.previous}`,`./files/${req.body.new.split(' ').join('')}.txt`,(err)=>{
        res.redirect("/");
    })
})
app.listen(3000);