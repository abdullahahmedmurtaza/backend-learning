// Middlewares are functions that execute during the request to the server.
// Each middleware has access to request and response objects
// Middleware is the heart and soul of express, so understand them deeply --> express is also called as a middleware cake or sandwich.
// As far as functionality is concerned --> sky is the limit.

//  req ==> middleware ==> res

import express from 'express';
const PORT = process.env.PORT || 3000;

// A great example of middlewares is a package that logs the req method, path, and timestamp --> useful as apps get bigger.

const logger = (req,res,next)=>{
    console.log(req.method, req.url, new Date().getFullYear());
    // ALWAYS PASS THE MIDDLEWARE TO THE NEXT MIDDLEWARE OR TERMINATE (SEND YOUR OWN RESPONSE)
    next();
}

// if there are 100 paths or routes then it does not make sense to add the middleware to each route manually.

// Apply the middleware to anything after the base url '/api'.

// Visit the docs.
app.use('/api',logger);


const app = express();
// just pass the middleware --> express does the rest.
app.get('/',(req,res)=>{
    res.send('Home');
});
app.get('/about',(req,res)=>{
    res.send('About');
});
app.get('/contact',(req,res)=>{
    res.send('Contact');
});
app.get('/products',(req,res)=>{
    res.send('Products');
});
app.get('/order',(req,res)=>{
    res.send('Order');
});
app.listen(PORT,()=>{
    console.log(`Server started at port ${PORT}`);
});
