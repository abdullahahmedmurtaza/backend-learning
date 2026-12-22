import express from 'express';
import authorize from './authorize.js';

const PORT = process .env.PORT || 4000;
const app = express();

const logger = (req,res,next)=>{
    console.log(req.method, req.url, new Date().getFullYear());
    next(); 
}



// If there is no path, then the middleware will run on every single request.
// For multiple middlewares, we can add an array in which the order of the middleware matters a lot.
app.use([logger, authorize]);
app.get('/',(req,res)=>{
    res.status(200).end('Home');
});

// Use of middleware --> can be in the .use or in the route itself.
// Middleware options --> our own / express / third-party.

app.listen(PORT,()=>{
    console.log(`Server started at port ${PORT}`);
});


// Remember the express.static --> That is a built-in middleware.
// The third party middleware is morgan --> install from npm --> used for logging. --> app.use(morgan('tiny'));

