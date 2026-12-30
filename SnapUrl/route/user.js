const express=require("express")
const {signup,signupInterface}=require("../controllers/user")

const router=express.Router()

router.get("/",signupInterface)
router.post("/",signup)

module.exports=router