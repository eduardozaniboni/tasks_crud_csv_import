import http from "node:http";

const server = http.createServer((req, res) => {
  res.end("Hello, server!");
});

server.listen(3333);
