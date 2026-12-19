// Code that blocks the event loop.

import http from "http";

const server = http.createServer((req, res) => {
  if (req.url === "/") res.end("HomePage");
  if (req.url === "/about") {
    // Write some blocking code in here.
    for (let i = 0; i < 10001; i++)
      for (let j = 0; j < 10001; j++) console.log(`${i} ${j}`);
    res.end("AboutPage");
    // Everything will be blocked not just the about page but also the remaining pages.
  }
});

server.listen(5000, () => {
  console.log("server listening on port 5000");
});
