const Login=require("../models/user")
const {setUser}=require("../services/auth")

function signupInterface(req,res){
    return res.render("signup")
}

function loginInterface(req,res){
    return res.render("login")
}

async function signup(req,res){
    const {name,email,password}=req.body
    await Login.create({ name, email, password })
    return res.redirect("/login")
}

async function loginPage(req,res){
    const {email,password}=req.body
    const userrr=await Login.findOne({email,password})
    if(!userrr) return res.redirect("/signup")

    const token=setUser(userrr)
    res.cookie("uuid",token)
    return res.redirect("/")
}


module.exports={signup,signupInterface,loginInterface,loginPage}