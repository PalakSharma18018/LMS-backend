const Lesson_Progress =require('../model/lesson_progress');
exports.createLesson_Progress=async(req,res)=>{
    try{
        const lesson_progress=await Lesson_Progress.create(req.body)
        res.json(lesson_progress)
    }
    catch(err){
        console.log(err);
    }
}
exports.updateLesson_Progress=async(req,res)=>{
    try{
        const lesson_progress=await Lesson_Progress.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(lesson_progress)
    }catch(err){
        console.log(err)
    }
}
exports.deleteLesson_Progress=async(req,res)=>{
    try{
        const lesson_progress=await Lesson_Progress.findByIdAndDelete(req.params.id)
    }catch(err){
        console.log(err)
    }
}