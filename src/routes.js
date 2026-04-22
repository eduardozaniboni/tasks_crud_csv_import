import { Database } from "./database.js";
import { buildRoutePath } from "./utils/build-route-path.js";
import { randomUUID } from "node:crypto";

const database = new Database();

export const routes = [
  {
    method: "POST",
    path: buildRoutePath("/tasks"),
    handler: (req, res) => {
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
    },
  },
  {
    method: "GET",
    path: buildRoutePath("/tasks"),
    handler: (req, res) => {
      const { title, description } = req.query;

      const tasks = database.select(
        "tasks",
        title || description
          ? {
              title: title,
              description: description,
            }
          : null,
      );

      return res.end(JSON.stringify(tasks));
    },
  },
  {
    method: "PUT",
    path: buildRoutePath("/tasks/:id"),
    handler: (req, res) => {
      const { id } = req.params;
      const { title, description } = req.body;

      const task = {
        title,
        description,
        updated_at: new Date(),
      };

      const data = database.update("tasks", id, task);

      if (data) {
        return res.writeHead(400).end(JSON.stringify(data));
      }

      return res.writeHead(204).end();
    },
  },
  {
    method: "PATCH",
    path: buildRoutePath("/tasks/:id/completed"),
    handler: (req, res) => {
      const { id } = req.params;

      const data = database.updateCompletedAt("tasks", id, {
        completed_at: new Date(),
        updated_at: new Date(),
      });

      if (data) {
        return res.writeHead(400).end(JSON.stringify(data));
      }

      return res.writeHead(204).end();
    },
  },
  {
    method: "DELETE",
    path: buildRoutePath("/tasks/:id"),
    handler: (req, res) => {
      const { id } = req.params;

      const data = database.delete("tasks", id);

      if (data) {
        return res.writeHead(400).end(JSON.stringify(data));
      }

      return res.writeHead(204).end();
    },
  },
];
