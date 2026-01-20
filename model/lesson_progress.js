const mongoose=require('mongoose');
const Lesson_Progress=new mongoose.Schema({
    enrollment_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Enrollment',
    },
    lesson_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Lesson',
    },
    progress_percent:{
        type:Number,
    },
    completed_at:{
        type:Date,
        Timestamps:true
    }
})
module.exports=mongoose.model('Lesson_Progress',Lesson_Progress);

