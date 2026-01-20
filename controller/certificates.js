const Certificates=require('../model/certificates');
exports.createCertificates=async(req,res)=>{
    try{
        const certificates=await Certificates.create(req.body)
        res.json(certificates)
    }catch(err){
        console.log(err)
    }
}
exports.updateCertificates=async(req,res)=>{
    try{
        const certificates=await Certificates.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(certificates)
    }catch(err){
        console.log(err)
    }
}
exports.deleteCertificates=async(req,res)=>{
    try{
        const certificates=await Certificates.findByIdAndDelete(req.params.id)
    }catch(err){
        console.log(err)
    }
}