const { nanoid } = require("nanoid")
const URL = require("../models/url")

async function generateShortUrl(req, res) {
    const body = req.body
    if (!body.url) {
        return res.status(400).json({ error: "Url is required" })
    }

    const shortId = nanoid(8)
    await URL.create({
        shortId,
        redirectUrl: body.url,
        visitHistory: [],
        createdBy:req.user._id
    })
    const urls = await URL.find({ createdBy: req.user._id })

    return res.status(201).render("home", { id: shortId, urls })
}

async function displayUrl(req,res){
    const shortId=req.params.shortId
    const entry= await URL.findOneAndUpdate(
        {shortId},
        {$push:{visitHistory:{timestamp:Date.now()}}},
        {new:true}
    )
    if(!entry) return res.status(404).json({error:"Short URL not found"})
    
    return res.redirect(entry.redirectUrl)
}

async function info(req,res){
    const shortId=req.params.shortId
    const obj=await URL.findOne({shortId:shortId})
    if(!obj) return res.status(404).json({error:"Short URL not found"})
    
    return res.send(obj.visitHistory.length)
}

async function homepage(req,res){
    const urls = await URL.find({ createdBy: req.user._id })
    res.render("home", { urls })
}

async function loginInterface(req,res){
    res.render("signup")
}

module.exports = { generateShortUrl , displayUrl, info, homepage, loginInterface}