const Subscriptions =require('../model/subscriptions');
exports.createSubscriptions=async(req,res)=>{
    try{
        const subscriptions=await Subscriptions.create(req.body)
        res.json(subscriptions)
    }
    catch(err){
        console.log(err);
    }
}
exports.updateSubscriptions=async(req,res)=>{
    try{
        const subscriptions=await Subscriptions.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(subscriptions)
    }catch(err){
        console.log(err)
    }
}
exports.deleteSubscriptions=async(req,res)=>{
    try{
        const subscriptions=await Subscriptions.findByIdAndDelete(req.params.id)
    }catch(err){
        console.log(err)
    }
}