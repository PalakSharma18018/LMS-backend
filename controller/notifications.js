const Notification=require('../model/notifications');
exports.createNotification=async(req,res)=>{
    try{
        const notification=await Notification.create(req.body)
        res.json(notification)
    }catch(err){
        console.log(err);
    }
}
exports.updateNotification=async(req,res)=>{
    try{
        const notification=await Notification.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(notification)
    }
    catch(err){
        console.log(err)
    }
}
exports.deleteNotification=async(req,res)=>{
    try{ 
        const notification=await Notification.findByIdAndDelete(req.params.id)
    }
    catch(err){
        console.log(err)                                                                                            
    }
}