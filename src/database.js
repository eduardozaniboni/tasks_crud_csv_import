import fs from "node:fs/promises";

const databasePath = new URL("db/db.json", import.meta.url);

export class Database {
  #database = {};

  constructor() {
    fs.readFile(databasePath, "utf-8")
      .then((data) => {
        this.#database = JSON.parse(data);
      })
      .catch(() => {
        this.#persist();
      });
  }

  #persist() {
    fs.writeFile(databasePath, JSON.stringify(this.#database));
  }

  insert(table, data) {
    if (Array.isArray(this.#database[table])) {
      this.#database[table].push(data);
    } else {
      this.#database[table] = [data];
    }

    this.#persist();

    return data;
  }

  select(table, search) {
    let data = this.#database[table] ?? [];

    if (search) {
      data = data.filter((row) => {
        return Object.entries(search).some(([key, value]) => {
          if (value) {
            return row[key].toLowerCase().includes(value.toLowerCase());
          }
        });
      });
    }

    return data;
  }

  update(table, id, data) {
    const rowIndex = this.#database[table].findIndex((row) => row.id === id);

    if (rowIndex == -1) {
      return { message: "ID not exists" };
    }

    if (rowIndex > -1) {
      const task = this.#database[table][rowIndex];

      this.#database[table][rowIndex] = { ...task, ...data };

      this.#persist();
    }
  }

  updateCompletedAt(table, id, data) {
    const rowIndex = this.#database[table].findIndex((row) => row.id === id);

    if (rowIndex == -1) {
      return { message: "ID not exists" };
    }

    if (rowIndex > -1) {
      const task = this.#database[table][rowIndex];

      if (task.completed_at) {
        this.#database[table][rowIndex] = { ...task, completed_at: null };
      } else {
        this.#database[table][rowIndex] = { ...task, ...data };
      }

      this.#persist();
    }
  }

  delete(table, id) {
    const rowIndex = this.#database[table].findIndex((row) => row.id === id);

    if (rowIndex == -1) {
      return { message: "ID not exists" };
    }

    if (rowIndex > -1) {
      this.#database[table].splice(rowIndex, 1);
      this.#persist();
    }
  }
}
