const express= require("express")
const {info}=require("../controllers/index")

const router=express.Router({mergeParams:true})

router.get('/',info)

module.exports=router