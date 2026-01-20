const Review =require('../model/reviews');
exports.createReview=async(req,res)=>{
    try{
        const review=await Review.create(req.body)
        res.json(review)
    }
    catch(err){
        console.log(err);
    }
}
exports.updateReviews=async(req,res)=>{
    try{
        const reviews=await Review.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(reviews)
    }catch(err){
        console.log(err)
    }
}
exports.deleteReviews=async(req,res)=>{
    try{
        const reviews=await Review.findByIdAndDelete(req.params.id)
    }catch(err){
        console.log(err)
    }
}