import exp from 'express'
import {hash,compare} from 'bcryptjs'
import {UserModel} from '../models/UserModel.js'
import pkg from 'jsonwebtoken'
const {sign}=pkg
import {verifyToken} from '../middlewares/verifyToken.js'

//create mini-express app

export const userRoute=exp.Router()

//API routes

//create new user
userRoute.post("/user",async(req,res)=>{
    //get newUser from client
    let newUser=req.body
    //hash the plain password
   let hashedPassword=await hash(newUser.password,12)
    //replace plain password with hashedpassword
   newUser.password=hashedPassword
   //create user doc
   let newUserDoc=new UserModel(newUser)
   await newUserDoc.save()
   //send res
   res.status(201).json({message:"new user created"})
})

//user-authentication(login)
userRoute.post("/user-login",async(req,res)=>{
    //get user credentials object
    let userCred=req.body
    //find by email
    let userObj=await UserModel.findOne({ email: userCred.email })
    //if email not found
    if(userObj===null){
        res.json({message:"Invalid email"})
    }else{
        //compare passwords
        let status=await compare(userCred.password,userObj.password)
        //if passwords not match
        if(status===false){
            res.json({message:"Invalid Password"})
        }else{
            //create a token"
            let signedToken=sign({user:userObj},'abcxyz',{expiresIn:"7d"})
            //send token as httpOnly
            res.cookie("token",signedToken,{
                httpOnly:true,
                secure:true,
                sameSite:"none"
            })
            //send res
            res.json({message:"user login success",payload:userObj})
        }
    }
})

//user logout
userRoute.get("/logout",async(req,res)=>{
    res.clearCookie("token",{
          httpOnly:true,
          secure:true,
          sameSite:"none"
    })
    res.status(200).json({message:"logout success"})
})

//route to read user
userRoute.get("/user/:userId",async(req,res)=>{
    let uid=req.params.userId
    let userObj=await UserModel.findById(uid)
    res.status(200).json({message:"user",payload:userObj})
})

//create a middleware to verify user authentication
userRoute.get("/test",verifyToken,(req,res)=>{
   res.json({message:"this is protected route"})
})
