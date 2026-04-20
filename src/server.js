import http from "node:http";
import { json } from "./middleware/json.js";
import { randomUUID } from "node:crypto";
import { Database } from "./database.js";

const database = new Database();

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  await json(req, res);

  if (method === "POST" && url === "/tasks") {
    const { title, description } = req.body;

    const task = {
      id: randomUUID(),
      title,
      description,
      completed_at: null,
      created_at: new Date(),
      updated_at: null,
    };

    database.insert("tasks", task);

    return res.writeHead(201).end("Create task");
  }

  if (method === "GET" && url === "/tasks") {
    return res.end(database.select("tasks"));
  }

  if (method === "PUT" && url === "/tasks/:id") {
    return res.writeHead(204).end();
  }

  if (method === "PATCH" && url === "/tasks/:id") {
    return res.end("Update task status");
  }

  if (method === "DELETE" && url === "/tasks/:id/completed") {
    return res.end("Delete task");
  }

  return res.writeHead(404).end("Not found");
});

server.listen(3333);
