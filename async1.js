const fs = require("fs")

console.log("first log")

setImmediate(()=>console.log("immediate"))

fs.readFile('./text.txt',"utf8",(err,data)=>{

    setTimeout(()=>console.log("second timeout"),0)
    Promise.resolve().then(()=> console.log("second promise"))
    setImmediate(()=>console.log("second immediate"))
    console.log("read file, ",data)
})
Promise.resolve().then(() => console.log("promise resolved"));

setTimeout(()=> console.log("timeout log"),0)

process.nextTick(()=>{
    process.nextTick(()=>console.log("nested nexttick()"))
    setTimeout(()=>console.log("timeout inside nexttick"),0)
    console.log("process.nexttick()")
})

console.log("last line")