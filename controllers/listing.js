const Listing=require("../models/listing.js");

module.exports.index=async (req,res)=>{
    let data= await Listing.find({});
    res.render("listings/index.ejs",{data:data});
}

module.exports.renderNewform=(req,res)=>{
    res.render("listings/new.ejs");
}

module.exports.newListing=async (req,res,next)=>{
    let newListing=new Listing(req.body.listing);
    let title=req.body.listing.title;
    newListing.owner=req.user._id;
    console.log(newListing);

    if(newListing.image[0]===""){
       newListing.image[0]="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    }
    await newListing.save();
    req.flash("success",`successfully Listed ${title}`);
    res.redirect("/listing");
  
}

module.exports.showListing=async (req,res)=>{
    let {id}=req.params;
    let data=await Listing.findById(id).populate({
        path:"reviews",
        populate:{
            path:"author",
        },
    })
    .populate("owner");
    if(!data){
        req.flash("error","Listing you request not exists");
        res.redirect("/listings");
    }
    console.log(data);
    res.render("listings/show",{data})
}

module.exports.editListing=async (req,res,next)=>{
    let {id}=req.params;
    let data=await Listing.findById(id);
    res.render("listings/edit",{data});
}

module.exports.updateListing= async (req,res)=>{
    if(!req.body.listing){
        new ExpressError(404,"Send Valid listings")
    }
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    req.flash("success","succesfully editted!");
    res.redirect(`/listing/${id}`);
} 

module.exports.destroyListing=async (req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","succesfully Deleted!");
    res.redirect("/listing");
}

module.exports.category=async (req,res)=>{
    res.send(req);
}