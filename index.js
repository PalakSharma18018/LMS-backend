const express= require('express')
const cors=require('cors')
const connnectDB=require('./config/db')
const router=require('./routes/routes')
const app=express();
const port=3000
app.use(express.json())
app.use(cors({
    origin:'http://localhost:3000',
    methods:["POST","PUT","DELETE"],
}))

app.use('/api/',router)
connnectDB();

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})