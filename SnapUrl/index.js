const express = require("express")
const path=require("path")
const cookieParser=require('cookie-parser')
const {restrictToLoggedInUser}=require('./middleware/auth')
const { connectDb } = require("./connection")
const app = express()

const {signupInterface}=require("./controllers/user")
const userRoute=require("./route/user")
const urlRoute = require("./route/index")
const getUrlRoute=require("./route/getindex")
const getInfo=require("./route/getinfo")
const homepage=require("./route/staticRoute")
const loginUser=require("./route/login")

const PORT = 8000

connectDb("mongodb://127.0.0.1:27017/urlshorter")
.then(()=>console.log("Database Connected"))

app.set("view engine","ejs")
app.set("views",path.resolve("./view"))

app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cookieParser()) 

app.get("/signup",signupInterface)
app.use("/user",userRoute)
app.use('/login',loginUser)
app.use('/',restrictToLoggedInUser,homepage)
app.use("/url",restrictToLoggedInUser, urlRoute)
app.use("/info/:shortId",getInfo)
app.use("/:shortId", getUrlRoute)

app.listen(PORT, () => console.log(`Server Started on port ${PORT}`))