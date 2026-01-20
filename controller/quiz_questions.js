const Quiz_Questions =require('../model/quiz_questions');
exports.createQuiz_Questions=async(req,res)=>{
    try{
        const quiz_questions=await Quiz_Questions.create(req.body)
        res.json(quiz_questions)
    }
    catch(err){
        console.log(err);
    }
}
exports.updateQuiz_Questions=async(req,res)=>{
    try{
        const quiz_questions=await Quiz_Questions.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(quiz_questions)
    }catch(err){
        console.log(err)
    }
}
exports.deleteQuiz_Questions=async(req,res)=>{
    try{
        const quiz_questions=await Quiz_Questions.findByIdAndDelete(req.params.id)
    }catch(err){
        console.log(err)
    }
}