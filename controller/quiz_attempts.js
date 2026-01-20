const Quiz_Attempts=require('../model/quiz_attempts')
exports.createQuiz_Attempts=async(req,res)=>{
    try{
        const quiz_attempts=await Quiz_Attempts.create(req.body)
        res.json(quiz_attempts)
    }catch(err){
        console.log(err)
    }
}
exports.updateQuiz_Attempts=async(req,res)=>{
    try{
        const quiz_attempts=await Quiz_Attempts.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(quiz_attempts)
    }catch(err){
        console.log(err)
    }
}
exports.deleteQuiz_Attempts=async(req,res)=>{
    try{
        const quiz_attempts=await Quiz_Attempts.findByIdAndDelete(req.params.id)
    }catch(err){
        console.log(err)
    }
}
