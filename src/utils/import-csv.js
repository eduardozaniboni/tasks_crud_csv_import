import { parse } from "csv-parse";
import fs from "node:fs";
import { json } from "../middleware/json.js";
import { randomUUID } from "node:crypto";

const url = "http://localhost:3333/tasks";
const stream = fs.createReadStream("./tasks.csv");

let csvData = [];

for await (const chunk of stream.pipe(
  parse({
    delimiter: ",",
    columns: true,
  }),
)) {
  csvData.push(
    await fetch(url, {
      method: "POST",
      body: JSON.stringify(chunk),
    }),
  );
}
