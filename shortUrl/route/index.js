const express = require("express")
const { generateShortUrl } = require("../controllers/index")

const router = express.Router()

router.post("/", generateShortUrl)

module.exports = router