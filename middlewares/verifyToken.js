import pkg from 'jsonwebtoken'
const {verify}=pkg

export const verifyToken=(req,res,next)=>{
    //token verification logic
    //get token from req.cookies
    let token=req.cookies.token
    if(!token){
        res.json("unauthorized request")
    }else{
     try{
        //verify token with secrete key
        let decodedToken=verify(token,'abcxyz')  
        console.log("decoded token is",decodedToken)
        req.user=decodedToken.user
        next()
     }catch(err){
         res.json({message:"Invalid token and plz relogin"})
     }
    }
}