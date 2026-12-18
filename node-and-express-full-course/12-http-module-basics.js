// Remember : for proper development we will be using express which is an abstraction on top of nodeJS http module, so it is important to understand how it works under the hood.


// http module --> most important module
// When working on server setup in some way almost all the http methods will be covered. A few basic ones are covered here.

// Brief intro

import http from 'http';
// First param is ALWAYS req, second is ALWAYS response.
const server = http.createServer((req,res)=>{
    // Req is a giant object with a bunch of info
    console.log(req);
    // Routing basics using if
    if(req.url === '/')
        res.end('Welcome to our homepage.');
    if(req.url === '/about')
        res.end('Welcome to about');
    res.end(`
        <h1>Oops!</h1>
        <p>We cannot find the page you were looking for</p>
        <a href="/">Back to Homepage</a>
        `);
});

server.listen(5000);