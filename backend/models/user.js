const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true
    },

    profile:{
        type:String,
        default:"https://i.pravatar.cc/150"
    },

    bio:{
        type:String,
        default:"Hello! I'm using SocialSphere."
    }

},{
    timestamps:true
});

module.exports = mongoose.model("User", UserSchema);