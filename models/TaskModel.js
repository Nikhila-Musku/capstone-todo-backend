import {Schema,model} from 'mongoose'
import mongoose from 'mongoose'

const taskSchema=new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    status: {
       type:String,
       default:"Pending"
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,ref:'User'
    }
},{
    versionKey:false,
    timestamps:true,
    strict:"throw"
})

export const TaskModel=model("task",taskSchema)