const User=require("../models/user");

module.exports.signupForm= (req,res)=>{res.render("./users/signupform")}

module.exports.signup= async (req,res)=>{
       try{
        let {username,password,Email}=req.body;
        console.log(password)
        let newUser= new User({username:username,email:Email});
        let registereduser=await User.register(newUser,password);
        console.log(registereduser);
        req.login(registereduser,(err)=>{
            if(err){
                return next(err);
            }
            req.flash("success","Welcome To WonderLust");
            let redirectUrl=res.locals.redirectUrl || "/listing";
            console.log(redirectUrl);
            res.redirect(redirectUrl);
        })
       }catch(err){
         req.flash("error",err.message);
         res.redirect("/listing");
       }
    }

module.exports.loginForm= async (req,res)=>{res.render("./users/loginform")}

module.exports.login=async (req, res) => {
    req.flash("success", "Welcome back to WonderLust");
    console.log("Redirecting to:", res.locals.redirectUrl);
    res.redirect(res.locals.redirectUrl); // Use redirect URL from locals
}

module.exports.logout= (req,res,next)=>{req.logout((err)=>{
    if(err){
        return next(err)
    }
    req.flash("success","You are logged out!");
    res.redirect("/listing");
});};