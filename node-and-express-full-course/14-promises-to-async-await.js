// We can use async await --> We can wait for the process to complete, then on the basis of resolve and reject we can simply decide what we want to do.

// If we want to handle multiple operations using callbacks OR promises, there is a ton of nesting.

// Whereas in async await we can simply wait for the process to complete (promise --> resolve or rejected).

// To have some level of control over the behavior if things go wrong, we ALWAYS try to wrap the entire code in a try-catch block inside the async function.


// Read two files and write to one.


// Note : imports also execute all the top-level code in the file being imported.
import {getText} from './13-promises-basic-example.js';
const start = async ()=>{
    try{
    const first = await getText('./content/first.txt');
    const second = await getText('./content/second.txt');
    console.log(first,second);
    }catch(err){
        console.log(err);
    }
}
start();