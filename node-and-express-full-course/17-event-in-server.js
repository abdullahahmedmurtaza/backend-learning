// Using event emitter api in a server
import http from "http";

const server = http.createServer();

// server has a built-in property "on".

// emits request event
// subscribe / listen / respond

// Node docs --> class of http.Server. 
// It all leads to events even if we don't clearly see the class here.
// http.Server --> net.Server --> EventEmitter.


server.on("request", (req, res) => {
  res.end("Welcome");
});

server.listen(5000, () => {
  console.log("Server listening on port 5000.");
});
