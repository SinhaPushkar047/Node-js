const http=require("http")
const url=require("url")
const fs= require("fs")
const express=require("express")

const app=express()

app.get('/',(req,res)=>{
    return res.send("Hello from Homepage")
})

app.get("/about",(req,res)=>{
    return res.send(`Hello ${req.query.name}`)
})

app.listen(8000,()=> console.log("Server Started"))
