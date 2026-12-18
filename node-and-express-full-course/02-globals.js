// GLOBALS INSTEAD OF WINDOW

console.log(__dirname);
console.log(__filename);
console.log(process); //process is very important as it is the information about the current environment.
console.log(module);

// require is the syntax for importing in CommonJS

setInterval(()=>{
    console.log('hello');
},1000);