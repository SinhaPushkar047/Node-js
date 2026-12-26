const express = require("express")

const { connectDb } = require("./connection")
const URL = require("./models/url")
const app = express()

const urlRoute = require("./route/index")
const getUrlRoute=require("./route/getindex")
const getInfo=require("./route/getinfo")

const PORT = 8000

connectDb("mongodb://127.0.0.1:27017/urlshorter")
.then(()=>console.log("Database Connected"))

app.use(express.json())

app.use("/url", urlRoute)
app.use("/:shortId", getUrlRoute)
app.use("/info/:shortId",getInfo)

app.listen(PORT, () => console.log(`Server Started on port ${PORT}`))
