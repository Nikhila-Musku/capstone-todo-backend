import exp from 'express'
import {TaskModel} from '../models/TaskModel.js'
import {verifyToken} from '../middlewares/verifyToken.js'


//create mini-express
export const taskRoute=exp.Router()

//API routes

//create newtask
taskRoute.post("/task",verifyToken,async(req,res)=>{
    //get newtask from client
    let newTask=req.body
    newTask.userId=req.user._id
    //create task doc
    let taskObj=new TaskModel(newTask)
    //save in db
    await taskObj.save()
    //send res
    res.status(201).json({message:"new Task created",payload:taskObj})
})

//read all tasks
taskRoute.get('/tasks',verifyToken,async(req,res)=>{
    let taskList=await TaskModel.find({userId:req.user._id})
    res.status(200).json({message:"All tasks",payload:taskList})
})


//read task
taskRoute.get('/task/:taskId',verifyToken,async(req,res)=>{
    let tid=req.params.taskId
    let taskObj=await TaskModel.findOne({_id:tid,userId:req.user._id})
    res.status(200).json({message:"Task",payload:taskObj})
})

//update task
taskRoute.put('/task',verifyToken,async(req,res)=>{
    let modifiedTask=req.body
    let updatedTask=await TaskModel.findOneAndUpdate(
        {_id:modifiedTask._id,userId:req.user._id},
        {$set:{...modifiedTask}},
        {new:true}
    )
    res.status(200).json({message:"Task updated",payload:updatedTask});
})

//update status
taskRoute.put('/task/:taskId',verifyToken,async(req,res)=>{
    const taskid=req.params.taskId
    const updatedData=req.body
    const updatedTask=await TaskModel.findOneAndUpdate(
        {_id:taskid,userId:req.user._id},
        { $set: updatedData},
        { new: true }
    )
    res.status(200).json({message:"Task marked as completed",payload:updatedTask})
})

//delete task
taskRoute.delete('/task/:taskId',verifyToken,async(req,res)=>{
    let tid=req.params.taskId
    let deletedTask=await TaskModel.findOneAndDelete({_id:tid,userId:req.user._id})
    res.status(200).json({message:"Task deleted"})
})
