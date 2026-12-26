const express=require("express")
const user=require("./MOCK_DATA.json")
const fs=require("fs")
const mongoose=require("mongoose")
const { timeStamp } = require("console")

const app=express()
const PORT=8000

mongoose
.connect("mongodb://127.0.0.1:27017/server-testing")
.then(()=> console.log("MongoDb connected"))
.catch((err)=>console.log("Error Occurred",err))

const Schema=mongoose.Schema({
    first_name:{
        type:String,
        required:true
    },
    last_name:{
        type:String
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    gender:{
        type:String
    }
},{timestamps:true})

const User=mongoose.model("user",Schema)

app.use(express.urlencoded({ extended: false }))

app.get('/', (req,res)=>{
    return res.send("Welcome to the User Database Homepage")
})

app
.route('/api/users')
.get(async(req,res)=>{
    const dbuser=await User.find({})

    const html=`
        <ul>
            ${dbuser.map((i) => `<li>${i.first_name} - ${i.email}</li>`).join("")}
        </ul>
    `

    return res.send(html)
})
.post(async(req,res)=>{
    const body=req.body
    if(!body || !body.first_name || !body.last_name || !body.email || !body.gender){
        return res.status(400).json({msg:"All fields are necessary"})
    }

    const result= await User.create({
        first_name:body.first_name,
        last_name:body.last_name,
        email:body.email,
        gender:body.gender
    })

    return res.status(201).json({msg:"Data Stored successfully"})
})
.patch((req,res)=>{
    const id=Number(req.body.id)
    user.find((i)=>{
        if(i.id===id){
            Object.assign(i,req.body,{id})
        }
    })
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(user),(err,result)=>{
        if(err) res.send("Error Occurred",err)
        else res.send("Updated Successfully")
    })
})
.delete((req,res)=>{
    const id= Number(req.body.id)
    user.find((i,index)=>{
        if(i.id===id){
            user.splice(index,1)
            fs.writeFile("./MOCK_DATA.json",JSON.stringify(user),(err,result)=>{
                if(err) return res.send("Error",err)
                else return res.send("Data deleted successfully")
            })
        }
    })
})
app
.route('/api/users/:id')
.get(async(req,res)=>{
    const dbuser=await User.findById(req.params.id)
    
    const html=`
        <ul>
            <li>${dbuser.first_name} - ${dbuser.email}</li>
        </ul>
    `
    return res.send(html)
})

app.listen(PORT,()=> console.log(`Server Started at port ${PORT}`))