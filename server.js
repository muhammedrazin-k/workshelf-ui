const express=require('express')
const cors=require('cors')
require('dotenv').config()
const router=require('./routes/router')
require('./db/dbConnection')

//crete express server
const app=express()

//enable cors in server

app.use(cors())

// use default middleware
app.use(express.json())
app.use('/uploads',express.static('./uploads'))


app.use(router)





const PORT=process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log('app is running at port')
})

