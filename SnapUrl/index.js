const express = require("express")
const path=require("path")

const { connectDb } = require("./connection")
const app = express()

const URL=require("./models/url")

const urlRoute = require("./route/index")
const getUrlRoute=require("./route/getindex")
const getInfo=require("./route/getinfo")
const homepage=require("./route/staticRoute")

const PORT = 8000

connectDb("mongodb://127.0.0.1:27017/urlshorter")
.then(()=>console.log("Database Connected"))

app.set("view engine","ejs")
app.set("views",path.resolve("./view"))

app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.use('/',homepage)
app.use("/url", urlRoute)
app.use("/:shortId", getUrlRoute)
app.use("/info/:shortId",getInfo)

app.listen(PORT, () => console.log(`Server Started on port ${PORT}`))
