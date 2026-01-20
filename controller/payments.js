const Payment=require('../model/payments');
exports.createPayment=async(req,res)=>{
    try{
        const payment=await Payment.create(req.body)
        res.json(payment)
    }catch(err){
        console.log(err);
    }
}
exports.updatePayment=async(req,res)=>{
    try{
        const payment=await Payment.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(payment)
    }
    catch(err){
        console.log(err)
    }
}
exports.deletePayment=async(req,res)=>{
    try{ 
        const payment=await Payment.findByIdAndDelete(req.params.id)
    }
    catch(err){
        console.log(err)                                                                                            
    }
}