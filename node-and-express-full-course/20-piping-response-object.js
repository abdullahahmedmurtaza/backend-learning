import http from "http";
import fs from "fs";

const server = http.createServer((req, res) => {
  const fileStream = fs.createReadStream("./content/big.txt", "utf8");
  fileStream.on("open", () => {
    // pipe creates a writeable stream. --> write data in chunks
    // under the hood the response object becomes a writeable stream.

    fileStream.pipe(response);
  });
  fileStream.on("error", (error) => {
    res.end(error);
  });
});
server.listen(5000, () => {
  console.log("Server listening on port 5000");
});
