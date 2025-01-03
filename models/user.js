const mongoose=require("mongoose");
const passwordLocalMongoose=require("passport-local-mongoose");
const Schema=mongoose.Schema;

const userSchema=new Schema({
    email:{
       type:String,
       required:true
    },
    
});

userSchema.plugin(passwordLocalMongoose);
module.exports=mongoose.model("User",userSchema);