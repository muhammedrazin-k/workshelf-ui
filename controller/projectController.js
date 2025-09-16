const projectModel = require('../models/projectModel')
const userModel = require('../models/userModel')

const addprojectController=async(req,res)=>{
    const loggedinUser=req.userId
    const {title,languages,github,website,overview }=req.body
    console.log(req.file)
    const projectImg=req.file.filename
    console.log(title,languages,github,website,overview,projectImg)
    try {

        if(!title || !languages || !github || !website || !overview || !projectImg){
            throw new Error("enter your field fully...")
        }

        const existingGithub=await projectModel.findOne({github})
        if(existingGithub){
            res.status(400).json({message:"project is alredy existing your account"})
        }
        else{
            const newProject=new projectModel({
                title,languages,github,website,overview,projectImg,userId:loggedinUser
            })
            await newProject.save()
            
            res.status(200).json({message:"successfully saved your project",data:newProject})
        }
        
    } catch (err) {
        res.status(400).json({message:"ERROR: "+err.message})
        
    }
    
   
    

}

const homeProjectController=async(req,res)=>{
    try {
        const homeProject=await projectModel.find().limit(3)
        res.status(200).json({data:homeProject})
        
    } catch (err) {
        res.status(400).json({message:"ERROR: "+err.message})
        
    }

}

const allProjectController=async(req,res)=>{
    const {search}=req.query
    try {
        const allprojects=await projectModel.find({languages:{$regex:search,$options:"i"}})
        res.status(200).json({message:"successully got the all project",data:allprojects})
        
    } catch (err) {
        res.status(400).json({message:"ERROR: "+err.message})
        
    }
}

const userProjectController=async(req,res)=>{
    try {
        const loggedinUser=req.userId
        const userProject=await projectModel.find({userId:loggedinUser})
        res.status(200).json({message:"successfully got the user projects",data:userProject})
        
    } catch (err) {
        res.status(400).json({message:'ERROR: '+err.message})
        
    }
}

const updateProjectController=async(req,res)=>{
    const loggedinUser=req.user
    console.log("inside updateProjectController")
    const {id}=req.params
    const {title,languages,github,website,overview,projectImg}=req.body
   const uplodedImg=req.file?req.file.filename:projectImg


    try {
        const updatedProject=await projectModel.findByIdAndUpdate({_id:id},{title,languages,github,website,overview,projectImg:uplodedImg,userId:loggedinUser},{new:true})
        await updatedProject.save()
        console.log(updatedProject)
        res.status(200).json({data:updatedProject})
        
    } catch (err) {
        res.status(400).json(err)
        
    }

}

const deleteProjectController=async(req,res)=>{
    const {id}=req.params
    try {

        const deletedProject=await projectModel.findByIdAndDelete({_id:id})
        res.status(200).json({message:'deleted your project',deletedData:deletedProject})
        
    } catch (err) {
        res.status(400).json(err.message)
        
    }
}




module.exports={addprojectController,homeProjectController,allProjectController,userProjectController,updateProjectController,deleteProjectController}