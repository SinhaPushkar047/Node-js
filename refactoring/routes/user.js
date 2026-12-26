const express=require("express")
const router=express.Router()

const {getAllUsers,addUsers,updateUser,deleteUser}=require("../controllers/index")

router
.route('/')
.get(getAllUsers)
.post(addUsers)
.patch(updateUser)
.delete(deleteUser)

module.exports=router