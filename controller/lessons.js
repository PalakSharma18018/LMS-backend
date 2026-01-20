const Lesson=require('../model/lessons')
exports.createLesson=async(req,res)=>{
    try{
        const lesson=await Lesson.create(req.body)
        res.json(lesson)
    }catch(err){
        console.log(err)
    }
}
exports.updateLesson=async(req,res)=>{
    try{
        const lesson=await Lesson.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(lesson)
    }catch(err){
        console.log(err)
    }
}
exports.deleteLesson=async(req,res)=>{
    try{
        const lesson=await Lesson.findByIdAndDelete(req.params.id)
    }catch(err){
        console.log(err)
    }
}
