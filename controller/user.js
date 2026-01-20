const User=require('../model/user');
exports.createUser=async(req,res)=>{
    try{
        const user=await User.create(req.body)
        res.json(user)
    }catch(err){
        console.log(err);
    }
}
exports.updateUser=async(req,res)=>{
    try{
        const user=await User.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(user)
    }
    catch(err){
        console.log(err)
    }
}
exports.deleteUser=async(req,res)=>{
    try{ 
        const user=await User.findByIdAndDelete(req.params.id)
        res.json(user)
    }
    catch(err){
        console.log(err)                                                                                            
    }
}