const express=require("express")
const {homepage,loginInterface}=require("../controllers/index")

const router=express.Router()

router.get('/',homepage)

module.exports=router