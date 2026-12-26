const { nanoid } = require("nanoid")
const URL = require("../models/url")
const e = require("express")

async function generateShortUrl(req, res, next) {
    try {
        const body = req.body || {}
        if (!body.url) {
            return res.status(400).json({ error: "Url is required" })
        }

        const shortId = nanoid(8)
        await URL.create({
            shortId,
            redirectUrl: body.url,
            visitHistory: []
        })

        return res.status(201).render("home",{id:shortId});
    } catch (error) {
        return next(error)
    }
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
    res.render("home")
}
module.exports = { generateShortUrl , displayUrl, info, homepage}