const mongoose=require('mongoose');
const Subscriptions=new mongoose.Schema({
    plan_name:{
        type:String,
    },
    price:{
        type:Number
    },
    duration_days:{
        type:Number
    },
    status:{
        type:String,
        enum:['active','inactive']
    }
})
module.exports = mongoose.model('Subscriptions', Subscriptions);
