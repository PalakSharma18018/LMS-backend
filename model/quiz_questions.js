const mongoose=require('mongoose');
const Quiz_Question=new mongoose.Schema({
    quiz_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Quiz',
        required:true
    },
    question:{
        type:String,
    },
    option_a:{
        type:String,
    },
    option_b:{
        type:String,
    },
    option_c:{
        type:String,
    },      
    option_d:{
        type:String,
    },
    correct_option:{    
        type:String,
    }
})

module.exports = mongoose.model('Quiz_Question', Quiz_Question);
