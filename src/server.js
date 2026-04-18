import http from "node:http";
import { json } from "./middleware/json.js";
import { randomUUID } from "node:crypto";

let tasks = [];

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  await json(req, res);

  if (method === "POST" && url === "/tasks") {
    const { title, description } = req.body;

    tasks.push({
      id: randomUUID(),
      title,
      description,
      completed_at: null,
      created_at: new Date(),
      updated_at: null,
    });

    return res.writeHead(201).end("Create task");
  }

  if (method === "GET" && url === "/tasks") {
    return res.end(JSON.stringify(tasks));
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
