const express=require("express");
const router=express.Router({mergeParams:true});
const User=require("../models/user");
const WrapAsync=require("../util/WrapAsync.js");
const ExpressError=require("../util/ExpressError.js");
const passport = require("passport");
const {saveUrl}=require("../middleware/middleware.js")

const userController=require("../controllers/user.js");
const validateUser=(req,res,next)=>{
    let {error}=userSchema.validate(req.body);
    if(error){
        throw new ExpressError(400,error);
    }
    else{
        next();
    }
}

router.route("/signup")
.get(userController.signupForm)
.post(userController.signup);


router.route("/login")
.get(userController.loginForm)
.post( saveUrl, // Must come before using `res.locals.redirectUrl`
   passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }),
  userController.login
);


router.get("/logout",
   userController.logout
)

module.exports=router;