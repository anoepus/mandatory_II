import {  DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("db/db.db");

export default db;