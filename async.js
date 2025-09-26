const fs = require("fs")
const https = require('https')

console.log("first log")

setImmediate(()=>console.log("immediate"))

fs.readFile('./text.txt',"utf8",(err,data)=>{
    console.log("read file, data")
})
Promise.resolve().then(() => console.log("promise resolved"));

setTimeout(()=> console.log("timeout log"),0)

process.nextTick(()=>console.log("process.nexttick()"))

https.get("https://dummyjson.com/products/1",(res)=>console.log("third log , fetched data"))

console.log("last line")