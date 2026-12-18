// Remember : for proper development we will be using express which is an abstraction on top of nodeJS http module, so it is important to understand how it works under the hood.


// http module --> most important module
// When working on server setup in some way almost all the http methods will be covered. A few basic ones are covered here.

// Brief intro

const http = require('http');

const server = http.createServer((request, response)=>{
    
});