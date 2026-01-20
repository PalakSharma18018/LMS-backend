const Course=require('../model/course');
exports.createCourse=async(req,res)=>{
    try{
        const course=await Course.create(req.body)
        res.json(course)
    }catch(err){
        console.log(err)
    }
}
exports.updateCourse=async(req,res)=>{
    try{
        const course=await Course.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(course)
    }catch(err){
        console.log(err)
    }
}

exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json({ message: "Course deleted successfully", course });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
