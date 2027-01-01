import express from 'express';
import cors from 'cors';
const app = express();

// Setting up CORS.
app.use(cors({
    origin : process.env.CORS_ORIGIN,
    credentials : true
}));

// Setting up configs for incoming data.
app.use(express.json({limit:'16kb'}));
app.use(express.urlencoded({limit:'16kb'}));
// Serving static assets.
app.use(express.static('public'));


export default app;