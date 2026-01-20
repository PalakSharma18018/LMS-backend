const Course_Sections = require('../model/course_sections');
exports.createCourse_sections=async(req,res)=>{
    try{
        const course_sections =await Course_Sections.create(req.body)
        res.json(course_sections)
    }catch(err){
        console.log(err)
    }
}
exports.updateCourse_sections=async(req,res)=>{
    try{
        const course_sections=await Course_Sections.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(course_sections)
    }catch(err){
        console.log(err)
    }
}
exports.deleteCourse_sections=async(req,res)=>{
    try{
        const courses_sections=await Course_Sections.findByIdAndDelete(req.params.id)
    }catch(err){
        console.log(err)
    }
}