const mongoose=require('mongoose');
const course_Sections=new mongoose.Schema({
    course_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Course'
    },
    title:{
        type:String,
        required:true
    },
    sort_order:{
        type:Number,
    }
});
module.exports=mongoose.model('course_Sections',course_Sections);


