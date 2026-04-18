import http from "node:http";
import { json } from "./middleware/json.js";

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  await json(req, res);

  if (method === "POST" && url === "/tasks") {
    return res.writeHead(201).end("Create task");
  }

  if (method === "GET" && url === "/tasks") {
    return res.end("List tasks");
  }

  if (method === "PUT" && url === "/tasks") {
    return res.end("Update task");
  }

  if (method === "PATCH" && url === "/tasks") {
    return res.end("Update task status");
  }

  if (method === "DELETE" && url === "/tasks") {
    return res.end("Delete task");
  }

  return res.writeHead(404).end("Not found");
});

server.listen(3333);
