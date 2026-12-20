console.log("Express Tutorial");

// Setting the server in the simple http module.
import http from "http";
const server = http.createServer((req, res) => {
  // Issues
  // No metadata about the response. (response headers)
    res.writeHead(200, {'content-type':'text/html'});
    // Content type is also called mime type or media type.
    res.write('<h1>Hello</h1>');
  // No routing (or if else / switch based routing)
  console.log("user hit the server");
  console.log(req.method);
  console.log(req.url);
  
  res.end();
    // Status codes --> MDN Docs. --> What is happening with the request?
    // MIME types --> MDN Docs. --> What are we sending back?
});
server.listen(5000, () => {
  console.log(`Server started at port 5000`);
});

// Express usually takes care of these things by itself.

// Routing on another server.


// Loading all files
import { readFileSync } from "fs";
const homePage = readFileSync('./index.html');

const server2 = http.createServer((req,res)=>{
    const url = req.url;
    if(url==='/')
        res.end(homePage);
    if(url==='/about')
        res.end('About');
    if(url==='/contact')
        res.end('Contact');
});
server2.listen(5001,()=>{
    console.log('Server listening at port 5001');
});
