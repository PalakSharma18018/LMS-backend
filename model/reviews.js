const mongoose=require('mongoose');
const Reviews=new mongoose.Schema({
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    course_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Course',
        required:true
    },
    rating:{
        type:Number,
    },
    review:{
        type:String,
    },
    created_at:{
        type:Date,
        Timestamps:true 
    }   
})
module.exports = mongoose.model('Reviews', Reviews);
