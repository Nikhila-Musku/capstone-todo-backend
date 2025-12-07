import exp from 'express'
import{connect} from 'mongoose'
import cookieparser from 'cookie-parser'
import cors from 'cors'
import { userRoute } from './routes/userRoutes.js'
import { taskRoute } from './routes/taskRoutes.js';

const app=exp()


app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
//add body parser middleware
app.use(exp.json())
app.use(cookieparser())
app.use("/user-api",userRoute)
app.use("/task-api",taskRoute)

//connect to db
let dbOfUrl="mongodb://localhost:27017/todotask"
const port=5000
connect(dbOfUrl)
.then(()=>{
     console.log("DB connection success")
     //start HTTP server
     app.listen(port,()=>console.log(`HTTP server listening on port ${port}`))
})
.catch(err=>{
    console.log("Err in DB connection:",err)
})


//error handling
app.use((err,req,res,next)=>{
    res.json({message:"Error",payload:err})
})
