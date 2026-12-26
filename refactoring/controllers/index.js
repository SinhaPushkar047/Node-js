const User =require("../models/user")

async function getAllUsers(req,res){
    const dbuser=await User.find({})
    const html=`
        <ul>
            ${dbuser.map((i) => `<li>${i.first_name} - ${i.email}</li>`).join("")}
        </ul>
    `
    return res.send(html)
}

async function addUsers(req,res){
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
}

async function updateUser(req,res){
    const body=req.body
    if(!body || !body.id){
        return res.status(400).json({msg:"Id is necessary"})
    }

    const updates={}
    if(body.first_name) updates.first_name=body.first_name
    if(body.last_name) updates.last_name=body.last_name
    if(body.email) updates.email=body.email
    if(body.gender) updates.gender=body.gender

    if(Object.keys(updates).length===0) return res.status(400).json({msg:"Nothing to update"})

    const result= await User.findByIdAndUpdate(body.id,updates)

    if(!result){
        return res.status(404).json({msg:"User not found"})
    }

    return res.status(200).json({msg:"Data Updated successfully"})
}

async function deleteUser(req,res){
    const body=req.body
    if(!body || !body.id){
        return res.status(400).json({msg:"Id is necessary"})
    }
    await User.findByIdAndDelete(body.id)
    return res.status(200).json({msg:"Data Deleted successfully"})
}

module.exports={
    getAllUsers,
    addUsers,
    updateUser,
    deleteUser
}