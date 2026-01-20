const mongoose=require('mongoose');
const Notifications=new mongoose.Schema({
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    title:{
        type:String,
        required:true,
    },
    message:{
        type:String,
        required:true,
    },
    is_read:{
        type:Boolean,
    },
    created_at:{
        type:Date,
        Timestamps:true,
    },
})
module.exports = mongoose.model('Notifications', Notifications);
