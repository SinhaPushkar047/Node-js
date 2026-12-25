const express=require("express")
const fs=require("fs")

const app=express()

app.use((req,res,next)=>{
    console.log("Hello from middleware1")
    next()
})

app.use((req,res,next)=>{
    console.log("Hello from middleware2")
    next()
})

app.get('/',(req,res)=>{
    res.send("welcome to homepage")
})

app
.route('/about/user')
.get((req,res)=>{
    return res.send("Data")
})

app.listen(8000,()=> console.log("Server Started"))