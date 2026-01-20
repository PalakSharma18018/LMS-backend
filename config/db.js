const mongoose = require('mongoose');

const db = async () => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/lmsables");
        console.log("Connected to MongoDB");
    }
    catch(err){
        console.log("Connect Failed", err.message);
    }
}

module.exports = db;