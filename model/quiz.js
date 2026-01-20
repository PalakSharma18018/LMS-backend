const mongoose = require('mongoose');
const Quiz = new mongoose.Schema({
    lesson_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Lesson',
    },
    title:{
        type:String,
        required:true
    },
    passing_marks:{
        type:Number,
    },
    time_limit:{
        type:Number,
    }
})

module.exports = mongoose.model('Quiz', Quiz);
