// Asynchoronous
const { readFile, writeFile } = require("fs");

// async ones require a callback. --> runs when we are done. Same thing with addEventListener.

// practice writing the callback for this at least 50 times

readFile('./content/first.txt','utf-8',(err,result)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log(result);
});


// For writing to a file we will be nesting the callbacks initially, afterwards we'll see a much much better approach to do these things.

// instead of directly console.logging results we will store and use them in the interpolated string.

// Classic example of a callback hell.


console.log('Starting Task')

readFile('./content/first.txt','utf-8',(err,result)=>{
    if(err){
        console.log(err);
        return;
    }
    const first = result;
    readFile('./content/second.txt','utf-8',(err,result)=>{
        if(err){
            console.log(err);
            return;
        }
        const second = result;
        writeFile('./content/result-async.txt',`The result is ${first} and ${second}`,(err,result)=>{
            if(err){
                console.log(err);
                return;
            }
            console.log(result);
        });
    });
});


console.log('Starting another task....');

