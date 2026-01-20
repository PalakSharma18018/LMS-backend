const mongoose=require('mongoose');
const Certificates=new mongoose.Schema({
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        require:true
    },
    course_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Course',
        require:true
    },
    certificate_no:{
        type:String,
    },
    issue_date:{
        type:Date,
        Timpestamps:true,
    },
    pdf_file:{
        type:String,
    }
})
module.exports=mongoose.model('Certificate',Certificates)

