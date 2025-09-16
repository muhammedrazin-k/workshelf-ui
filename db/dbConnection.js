const mongoose=require('mongoose')
const connectDb=mongoose.connect(process.env.mongo_uri)
.then(res=>{
    console.log('server successfully connected to mongodb')
}).catch(err=>{
    console.log('connection failed !! ')
    console.log(err)
})