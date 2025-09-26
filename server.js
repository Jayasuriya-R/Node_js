const http = require("http")
const instance = http.createServer(function(req,res){
    if(req.url == '/data'){
        res.end("sry no data")
    }
    res.end("hello all server")
});
instance.listen(3478);

console.log(instance)