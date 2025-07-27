const express = require("express");
const app = express();
const session = require("express-session");
const flash = require("connect-flash");
const path =  require("path");


const sessionOptions = ({secret : "mysupersecretstring ", 
    resave : false, saveUninitialized : true }) ;


    app.use(session( sessionOptions));
    app.use(flash());

    app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));



     app.get("/register",(req,res) => {
        let {name = "anonymous"}  = req.query;

        req.session.name = name;
    //    console.log(req.session.name);
        //res.send(name);
        req.flash("success","user registered successfully!");
        res.redirect("/hello");
     });


     app.get("/hello",(req,res) => {
        //console.log();
        res.render("page.ejs",{name : req.session.name,msg: req.flash('success')} );
     });

// app.get("/reqcount",(req,res) => {
//     if(req.session.count){
//         req.session.count++;
//     }
//     else{
//         req.session.count = 1;

//     }
//      res.send(`You  sednt a request ${req.session.count} times`);
// });


app.listen(3000,() => {
    console.log("Server is Listing to 3000");
});