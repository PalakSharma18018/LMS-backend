const mongoose=require('mongoose')
const Lesson=new mongoose.Schema({
    section_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Course_Section',
    },
    title:{
        type:String,
        required:true
    },
    lesson_type:{
        type:String,
        enum:['video','pdf','text','quiz']
    },
    video_url:{
        type:String,
    },
    content:{
        type:String,
    },
    duration:{
        type:String,
    },
    sort_order:{
        type:Number,
    },
    is_free_preview:{
        type:Boolean,
    }
})
module.exports=mongoose.model('Lesson',Lesson);



