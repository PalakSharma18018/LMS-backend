const mongoose=require('mongoose');
const Institute=new mongoose.Schema({
    institute_name:{
        type:String,
        required:true
    },
    logo:{
        type:String,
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
    address:{
        type:String,
        required:true,
    },
    status:{
        type:String,
        enum:['active','inactive']
    },
    created_at:{
        type:Date,
        Timestamps:true
    }
})
module.exports=mongoose.model('Institute',Institute);

