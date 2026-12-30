const express=require("express")
const {loginInterface,loginPage}=require("../controllers/user")

const router=express.Router()

router.get('/',loginInterface)
router.post('/',loginPage)

module.exports=router