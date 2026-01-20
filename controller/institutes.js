const Institute =require('../model/institutes');
exports.createInstitute=async(req,res)=>{
    try{
        const institute=await Institute.create(req.body)
        res.json(institute)
    }
    catch(err){
        console.log(err);
    }
}
exports.updateInstitute=async(req,res)=>{
    try{
        const institute=await Institute.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(institute)
    }catch(err){
        console.log(err)
    }
}
exports.deleteInstitute=async(req,res)=>{
    try{
        const institute=await Institute.findByIdAndDelete(req.params.id)
    }catch(err){
        console.log(err)
    }
}