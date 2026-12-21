import express from "express";
import path from 'path';
const PORT = process.env.PORT || 4000;
const app = express();
// __dirname is not available by default in es-modules, we have to reconstruct it.
const __dirname = import.meta.dirname;
// to serve the css + images --> We do not need to create specific routes for them.
// static --> server does not need to change them. --> express takes care of all the MIME types.
// Setup static and middleware.


// This is how to serve simple websites.

app.use(express.static('./public'));


app.get('/',(req,res)=>{
    // path.resolve converts a relative path segment to a standardized absolute path. --> Here, path.join can be used.


    // index.html is also a static file so it can also be moved to the public folder.

    // To change the file and then send it back is called SSR (server side rendering) for that we will use a template engine.
    res.sendFile(path.resolve(__dirname, './navbar-app/index.html'));
});
app.all('*',(req,res)=>{
    res.status(404).send('Resource not found.');
});
app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});
