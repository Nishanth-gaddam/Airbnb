const express=require("express");
const router=express.Router();
const WrapAsync=require("../util/WrapAsync.js");
const Listing=require("../models/listing.js");
const {islogin,isOwner}=require("../middleware/middleware.js");
const {validateListing}=require("../middleware/middleware.js");
// const { index } = require("../controllers/listing.js");
const listingController=require("../controllers/listing.js");
const multer=require("multer");
const {storage}=require("../cloudConfig.js");
const upload=multer({storage});


//index route
router.get("/",WrapAsync(listingController.index));

router
.route("/new")
.get(islogin,WrapAsync(listingController.renderNewform))
// .post( upload.single('listing[image]'),(req,res)=>{
//     res.send(req.file);
// })
.post(WrapAsync(listingController.newListing));

router
.route("/:id")
.get(WrapAsync(listingController.showListing))
.put(isOwner,WrapAsync(listingController.updateListing))
.delete(islogin,WrapAsync(listingController.destroyListing));

// edit route
router.get("/:id/edit",islogin, WrapAsync(listingController.editListing));

//categorySelection
router.get("/category",WrapAsync(listingController.category));
module.exports=router;
