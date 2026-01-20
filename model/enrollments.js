const mongoose=require('mongoose');
const Enrollment=new mongoose.Schema({
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
    },
    course_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Course',
    },
    enroll_date:{
        type:Date,
        Timestamps:true
    },
    expiry_date:{
         type:Date,
        Timestamps:true 
    },
    status:{
        type:String,
        enum:['active','expire','cancelled'],
    }
})
module.exports=mongoose.model('Enrollment',Enrollment);

