const { nanoid } = require("nanoid")
const URL = require("../models/url")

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

        return res.status(201).json({ id: shortId });
    } catch (error) {
        return next(error)
    }
}

module.exports = { generateShortUrl }