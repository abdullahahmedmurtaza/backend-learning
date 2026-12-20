import http from "http";
import { readFileSync } from "fs";
const html = readFileSync("./index.html");
const css = readFileSync("./styles.css");
const js = readFileSync("./browser-app.js");
const images = readFileSync("./logo.svg");

const server = http.createServer((req, res) => {
  const url = req.url;
  switch (url) {
    case "/":
      res.writeHead(200, { "content-type": "text/html" });
      res.end(html);
      break;
    case "/styles.css":
      res.writeHead(200, { "content-type": "text/css" });
      res.end(css);
      break;
    case "/logo.svg":
      res.writeHead(200, { "content-type": "image/svg+xml" });
      res.end(images);
      break;
    case "/browser-app.js":
      res.writeHead(200, { "content-type": "text/javascript" });
      res.end(js);
      break;

    default:
      res.end("Invalid Page");
      break;
  }
});
server.listen(4001, () => {
  console.log("server started at port 4001");
});
