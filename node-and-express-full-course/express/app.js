import express from 'express';
import {products} from './data.js'
const PORT = process.env.PORT || 3000;
const app = express();

app.get('/',(req,res)=>{
    res.json(products);
});


app.all('*',(req,res)=>{
    res.status(404).send('Resource not found.');
});
app.listen(PORT, ()=>{
    console.log(`Server listening on port ${PORT}`);
});