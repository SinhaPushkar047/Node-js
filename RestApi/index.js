const express=require("express")
const user=require("./MOCK_DATA.json")
const fs=require("fs")

const app=express()
const PORT=8000

app.use(express.urlencoded({ extended: false }))

app.get('/', (req,res)=>{
    return res.send("Welcome to the User Database Homepage")
})

app
.get('/api/users',(req,res)=>{
    return res.json(user)
})
.post('/api/users',(req,res)=>{
    const body=req.body
    user.push({id:user.length+1,...body})
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(user),(err,result)=>{
        if(err) return res.send("Error",err)
        else return res.send("Data entered successfully")
    })
})
.patch('/api/users',(req,res)=>{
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
.delete('/api/users',(req,res)=>{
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

app.get("/users",(req,res)=>{
    const html=`
        <ul>
            ${user.map((i) => `<li>${i.first_name}</li>`).join("")}
        </ul>
    `

    return res.send(html)
})

app
.route("/api/users/:id")
.get((req,res)=>{
    const id=Number(req.params.id)
    const data= user.find((i)=> i.id===id)
    return res.json(data)
})
.patch((req,res)=>{
    return res.json({status:'Pending'})
})
.delete((req,res)=>{
    return res.json({status:'Pending'})
})



app.listen(PORT,()=> console.log(`Server Started at port ${PORT}`))