if(process.env.NODE_ENV!="production"){
    require('dotenv').config();
}
console.log(process.env.SECRET);

const express=require("express");
const mongoose=require("mongoose");
const path=require("path");
const methodoverride=require("method-override");
const ejsmate=require("ejs-mate");
const ExpressError=require("./util/ExpressError.js");
const cookieParser=require("cookie-parser");
const session=require("express-session");
const MongoStore=require("connect-mongo")
const flash=require("connect-flash");
const passport=require("passport");
const localStrategy=require("passport-local");
const User=require("./models/user.js");
const multer  = require('multer');
const {storage}=require("./cloudConfig.js");
const DbUrl=process.env.DB_URL;
const upload=multer({storage});

const port=8080;

const listingsRouter=require("./router/listing.js");
const reviewRouter=require("./router/review.js");
const userRouter=require("./router/user.js");

const app=express();
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodoverride("_method"));
app.engine("ejs",ejsmate);

const store=MongoStore.create({
    mongoUrl:DbUrl,
    crypto:{
        secret:process.env.SECRET,
    },
    touchAfter:24*60*60,
});

store.on("error",()=>{
    console.log("EROR IN MONGOSEESIION",err);
})
const sessionOpt={
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+1000*60*60*24*7,
        maxAge:1000*60*60*24*7,
        httpOnly:true,
    }
};

app.use(session(sessionOpt));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.CurrUsrr=req.user;
    next();
})

async function main() {
    await mongoose.connect(DbUrl);
}
main()
.then((res)=>{
    console.log("database connected succesfully");
})
.catch((err)=>{
    console.log(err);
});



app.use("/listing",listingsRouter);
app.use("/listing/:id/review",reviewRouter);
app.use("/",userRouter);


app.all("*",(req,res,next)=>{
   next(new ExpressError(404,"Page Not Found!"));
});

app.use((err,req,res,next)=>{
    let {statusCode=404,message="something went Wrong"}=err;
    res.render("error.ejs",{err});
    console.log(err.name)
})

app.listen(port,()=>{
   console.log("Server Running on port 8080")
})

