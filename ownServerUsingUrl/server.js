const http=require("http")
const fs=require("fs")
const url=require('url')

const myServer= http.createServer((req,res)=>{
    const log=`${new Date().toLocaleString()}: ${req.url} new request received\n`
    const myurl=url.parse(req.url,true)
    console.log(myurl)
    fs.appendFile("log.txt",log,(err,data)=>{
        switch(myurl.pathname){
            case "/":
                res.end("Homepage")
                break
            case "/about":
                res.end(`Hi ${myurl.query.myname}`)
                break
            case "/search":
                res.end(`Your search result for ${myurl.query.search_query}`)
            default:
                res.end("404 Not Found")
        }
    })
})

myServer.listen(8000,()=> console.log("Server Started"))
