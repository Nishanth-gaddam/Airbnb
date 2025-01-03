const Listing=require("../models/listing.js");
const {listingSchema,reviewSchema}=require("../schema.js");
const ExpressError=require("../util/ExpressError.js");

module.exports.islogin = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl; // Save the attempted URL
        req.flash("error", "Must be logged in to create a listing");
        return res.redirect("/login"); // Redirect to login
    }
    next();
};

// Middleware to retrieve saved redirect URL
module.exports.saveUrl = (req, res, next) => {
    // Set redirect URL to locals, defaulting to "/listing" if not set
    res.locals.redirectUrl = req.session.redirectUrl || "/listing";

    // Clear redirect URL from session after use
    delete req.session.redirectUrl;

    next();
};

module.exports.isOwner= async (req,res,next)=>{
    let {id}=req.params;
    let data=req.body.listing;
    let listing=await Listing.findById(id);
    // if(!CurrUsrr && listing.owner.equals(res.locals.CurrUsrr._id)){
    //     req.flash("error","Yoy have no permission to update!");
    //     return res.redirect(`/listing/${id}`);
    // }
    next();
}

module.exports.validateListing=(req,res,next)=>{
    let {error}=listingSchema.validate(req.body);
    if(error){
        throw new ExpressError(400,error);
    }
    else{
        next();
    }
}

module.exports.validateReview=(req,res,next)=>{
    let {error}=reviewSchema.validate(req.body);
    if(error){
        throw new ExpressError(400,error);
    }
    else{
        next();
    }
}