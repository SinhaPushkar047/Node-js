const jwt=require("jsonwebtoken")
const secret="SinhaXPushkar"

function setUser(user){
    // Sign with the same secret used by getUser to verify the JWT.
    return jwt.sign({
        _id:user._id,
        email:user.email
    },secret)
}

function getUser(token){
    if(!token) return null
    try{
        return jwt.verify(token,secret)
    }catch(error){
        // Invalid or expired JWTs should follow the existing unauthenticated redirect path.
        if(error instanceof jwt.JsonWebTokenError) return null
        throw error
    }
}

module.exports={
    setUser,getUser
}