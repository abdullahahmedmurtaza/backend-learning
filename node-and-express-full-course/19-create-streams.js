// Streams in NodeJS --> read or write sequentially
// When we have to handle or manipulate streaming data for example continuous source , streams come in handy.


// There are 4 types of streams in NodeJS
// Writeable
// Readable
// Duplex
// Transform

// Like events a lot of the built-in modules implement the Streams interface
// The streams interface also extends the EventsEmitter class

// It is an advanced topic in NodeJS.

// Use a stream to read the file --> variables fail for large file sizes. They take up more memory.

import {createReadStream} from 'fs';
const stream = createReadStream('../content/big.txt',{
    highWaterMark: 9000,
    encoding: 'utf-8'
});

// Splits the chunks into 64kbs
// Last chunk has the remaining bytes

stream.on('data',(result)=>{
    console.log(result);
});
stream.on('error',(error)=>{
    console.log(error);
})