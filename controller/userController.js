const userModel = require("../models/userModel")
const jwt=require('jsonwebtoken')

const userController=async(req,res)=>{

    const {username,email,password}=req.body

    try {

        const existingUser=await userModel.findOne({email})
        
        if(existingUser){
            
            res.status(401).json({message:'user already registered'})
        }
        else{
            const newUser= new userModel({
                username,email,password
            })
            await newUser.save()
            res.status(200).json({message:'successfully registered new user',data:newUser})
        }
        
    } catch (err) {
        res.status(400).json({message:'ERROR: '+err.message})
        
    }
    
}

const loginController=async(req,res)=>{
    
    const {email, password}=req.body

    try {

        const existingUser=await userModel.findOne({email,password})

        if(existingUser){
            const token=jwt.sign({id:existingUser._id},process.env.JWT_PASSWORD)
            res.status(200).json({message:'successfully logedin',data:existingUser,token:token})
        }else{
            res.status(404).json('invalid credential')
        }
        
    } catch (err) {
        res.status(401).json(err)
        
    }
}

const updateUserProfileController=async(req,res)=>{
    const loggedinUser=req.userId
    const {github,linkdin,projectpic}=req.body
    uploadedImg=req.file?req.file.filename:projectpic

    try {
        

        const updateProfile=await userModel.findByIdAndUpdate({_id:loggedinUser},{$set:{github,linkdin,profilepic:uploadedImg}},{new:true})
        await updateProfile.save()
        console.log(updateProfile)
        res.status(200).json({message:'successfully upadated profile',updatedData:updateProfile})
        
    } catch (err) {
        res.status(400).json(err.message)
        
    }
}

module.exports={userController,loginController,updateUserProfileController}