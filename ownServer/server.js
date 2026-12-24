const http=require("http")
const fs=require("fs")

const myServer= http.createServer((req,res)=>{
    const log=`${new Date().toLocaleString()}: ${req.url} new request received\n`
    console.log(req.url)
    fs.appendFile("log.txt",log,(err,data)=>{
        switch(req.url){
            case "/":
                res.end("Homepage")
                break
            case "/about":
                res.end("My name is Pushkar Sinha")
                break
            default:
                res.end("404 Not Found")
        }
    })
})

myServer.listen(8000,()=> console.log("Server Started"))