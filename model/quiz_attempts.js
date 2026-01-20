const mongoose=require('mongoose');
const Quiz_Attempts=new mongoose.Schema({
    quiz_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Quiz',
        required:true
    },
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    score:{
        type:Number,
    },
    is_passed:{
        type:Boolean,
    },
    attempted_at:{
        type:Date,
        timestamp:true,
    }
})
module.exports=mongoose.model('Quiz_Attempts',Quiz_Attempts);

