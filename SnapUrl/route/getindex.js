const express = require("express")
const {displayUrl}=require("../controllers/index")

const router=express.Router({mergeParams: true})

router.get('/',displayUrl)

module.exports=router   