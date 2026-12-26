const fs=require("fs")

function logReqRes(filename){
    return (req,res,next)=>{
        fs.appendFile(
            "log.txt",
            `\n ${Date.now()} : ${req.ip} ${req.method}: ${req.path}\n`,
            (err,data)=>{
                if(err) res.send("Error Occured",err)
                else next()
            }
        )
    }
}

// Export via CommonJS so index.js can register the request logger.
module.exports={logReqRes}