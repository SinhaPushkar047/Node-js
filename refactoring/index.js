const express=require("express")
const{connectMongoDB}=require("./connections")

const{logReqRes}=require("./middleware/index")

const userRouter=require('./routes/user')

const app=express()
const PORT=8000

connectMongoDB("mongodb://127.0.0.1:27017/server-testing")
.then(()=> console.log("Database Connected"))

app.use(express.urlencoded({ extended: false }))
app.use(logReqRes("log.txt"))

app.use("/users",userRouter)

app.listen(PORT,()=> console.log(`Server Started at port ${PORT}`))