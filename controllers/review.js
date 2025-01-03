const Review=require("../models/review.js");
const Listing=require("../models/listing.js");

module.exports.createReview= async (req,res)=>{
    let listing= await Listing.findById(req.params.id);
    let newReview=new Review(req.body.review);
    newReview.author=req.user._id
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();
    req.flash("success",`New Review is Listed`)
    res.redirect(`/listing/${req.params.id}`);
}

module.exports.destroyReview=async (req,res)=>{
    let {id,reviewId}=req.params;
    console.log(id)
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","succesfully Deleted");
    res.redirect(`/listing/${id}`);
    
}