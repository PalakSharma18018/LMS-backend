const mongoose=require('mongoose');
const Payments=new mongoose.Schema({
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
    amount:{
        type:Number,
        required:true
    },
    payment_method:{
            type:String,
    },
    transaction_id:{
        type:String,
    },
    payment_status:{
        type:String,
        enum:['success','faild','pending']
    },
    paid_at:{
        type:Date,
        Timestamps:true,
    }
})

module.exports = mongoose.model('Payments', Payments);
