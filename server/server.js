const http = require("http")
const ws = require('ws')

const server = http.createServer((req,res)=>{
    res.writeHead(200,{"Content-Type":"application/json"})
    res.end(JSON.stringify({
        data:"HEllo WOrld"
    }));
})

server.listen(2000,()=>{console.log("Server running")});
