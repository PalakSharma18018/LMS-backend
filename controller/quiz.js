const Quiz =require('../model/quiz');
exports.createQuiz=async(req,res)=>{
    try{
        const quiz=await Quiz.create(req.body)
        res.json(quiz)
    }
    catch(err){
        console.log(err);
    }
}
exports.updateQuiz=async(req,res)=>{
    try{
        const quiz=await Quiz.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(quiz)
    }catch(err){
        console.log(err)
    }
}
exports.deleteQuiz=async(req,res)=>{
    try{
        const quiz=await Quiz.findByIdAndDelete(req.params.id)
    }catch(err){
        console.log(err)
    }
}