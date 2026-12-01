import db from "./connection.js";

const createDb = process.argv.includes("--create-db");

if (createDb) {
	db.exec("DROP TABLE IF EXISTS users;");
}

//DDL

db.exec(`
	CREATE TABLE IF NOT EXISTS users (
		user_id INTEGER PRIMARY KEY AUTOINCREMENT,
		email VARCHAR(255),
		username VARCHAR(30),
		password VARCHAR(255),
		isVerified BOOLEAN
	);
`);

// DML
// begge passwords er test
if (createDb) {
	db.exec("INSERT INTO users (email, username, password, isVerified) VALUES ('test@test.com', 'test', '$2b$14$g1qSa8e6yKxwXQKnkQgJZ.yU/nlWG1b.o.cdbUztMAJLb2MOCx3aS', '1');");
	db.exec("INSERT INTO users (email, username, password, isVerified) VALUES ('not@verified.com', 'notverified', '$2b$14$g1qSa8e6yKxwXQKnkQgJZ.yU/nlWG1b.o.cdbUztMAJLb2MOCx3aS', '0');");
};