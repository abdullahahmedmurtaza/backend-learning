import express from 'express';

// express has methods --> The same as http methods.
// .status method --> to tell the status.

const PORT = process.env.PORT || 3000;
const app = express();
app.get('/',(req,res)=>{
    console.log('User hit the resource');
    res.send('Home Page');
});
app.get('/about',(req,res)=>{
    res.send('About Page');
});
app.all('*',(req,res)=>{
    res.status(404).send('<h1>Resource not found</h1>');
})
app.listen(PORT,()=>{
    console.log(`Server Started at port ${PORT}`);
});