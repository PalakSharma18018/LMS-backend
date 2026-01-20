const mongoose=require('mongoose');
const course=new mongoose.Schema({
    institute_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Institute',
    },
    trainer_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
    },
    title:{
        type:String,
        required:true
    },
    slug:{
        type:String,
        required:true,
    },
    thumbnail:{
        type:String,
    },
    description:{
        type:String,
    },
    price:{
        type:Number,
        required:true,
    },
    discount_price:{
        type:Number,
    },
    duration:{
        type:String,
    },
    level:{
        type:String,
        enum:['beginner','intermediate','advanced']
    },
    language:{
        type:String,
    },
    status:{
        type:String,
        enum:['draft','published','archived']
    },
  
},{timestamps:true})

module.exports = mongoose.model('course',course);

