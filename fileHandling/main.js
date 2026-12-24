const fs= require("fs")

//Sync write
fs.writeFileSync('./test.txt','Hey my name is Pushkar')

//Async write
// it requires a callback function
fs.writeFile('./test2.txt','Hey there again',(error)=>{})

//sync read
const result=fs.readFileSync('./test.txt',"utf-8")
console.log(result)

//async read
fs.readFile('./test2.txt','utf-8',(err,result)=>{
    if(err) console.log("Error",err)
    else console.log(result)
})

//sync append
fs.appendFileSync('./test.txt',' nice to meet you')

//sync copy
fs.cpSync('./test.txt','./copy.txt')

//remove file
fs.unlinkSync('./copy.txt')

//stats of file
console.log(fs.statSync('./test.txt'))

//make directory
fs.mkdirSync("my-docs/a/b", {recursive: true})