const mongoose=require('mongoose');
const User=new mongoose.Schema({
    role:{
        type:String,
       enum:['super_admin','institute_admin','trainer','student']
    },
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    mobile:{
        type:Number,
        required:true,
    },
    password:{
        type:Number,
        required:true,
    },
    profile_image:{
        type:String,
    },
    status:{
        type:String,
        enum:['active','inactive','blocked'],
    },
    created_at:{
        type:Date,
        Timestamps:true
    }
})

module.exports = mongoose.model('user', User);
