import express from 'express';
const app = express();
export default app;

app.use(express.json({limit:'16kb'}));
app.use(express.urlencoded({limit:'16kb'}));
app.use(express.static('public'));