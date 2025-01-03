const express=require("express");
const router=express.Router({mergeParams:true});
const WrapAsync=require("../util/WrapAsync.js");
const {listingSchema,reviewSchema}=require("../schema.js");
const ExpressError=require("../util/ExpressError.js");
const Review=require("../models/review.js");
const Listing=require("../models/listing.js");
const {validateReview,islogin}=require("../middleware/middleware.js");
const reviewControllers=require("../controllers/review.js");
//addReview
router.post("/",islogin,validateReview,WrapAsync(
   reviewControllers.createReview
));

//delete review
router.delete("/:reviewId",WrapAsync(reviewControllers.destroyReview));

module.exports=router;