const Enrollments =require('../model/enrollments');
exports.createEnrollments=async(req,res)=>{
    try{
        const enrollments=await Enrollments.create(req.body)
        res.json(enrollments)
    }
    catch(err){
        console.log(err);
    }
}
exports.updateEnrollments=async(req,res)=>{
    try{
        const enrollments=await Enrollments.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(enrollments)
    }catch(err){
        console.log(err)
    }
}
exports.deleteEnrollments=async(req,res)=>{
    try{
        const enrollments=await Enrollments.findByIdAndDelete(req.params.id)
    }catch(err){
        console.log(err)
    }
}