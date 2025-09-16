const express=require('express')
const { userController, loginController, updateUserProfileController } = require('../controller/userController')
const { addprojectController, homeProjectController, allProjectController, userProjectController, updateProjectController, deleteProjectController } = require('../controller/projectController')
const jwtMiddleware=require('../middleware.js/jwtMiddleware')
const multermiddleware = require('../middleware.js/multerMiddleware')


const router=express.Router()

router.post('/register',userController)
router.post('/login',loginController)
router.post('/add-project',jwtMiddleware,multermiddleware.single('projectImg'),addprojectController)
router.get('/get-homeprojects',homeProjectController)
router.get('/get-allprojects',jwtMiddleware,allProjectController)
router.get('/get-userprojects',jwtMiddleware,userProjectController)
router.put('/edit/project/:id',jwtMiddleware,multermiddleware.single('projectImg'),updateProjectController)
router.delete('/delete/project/:id',jwtMiddleware,deleteProjectController)
router.put('/update/profile',jwtMiddleware,multermiddleware.single('profilepic'),updateUserProfileController)

module.exports=router