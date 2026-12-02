import db from "./connection.js";

const createDb = process.argv.includes("--create-db");

if (createDb) {
	db.exec("DROP TABLE IF EXISTS users;");
}

//DDL
//VARCHAR(n) becomes TEXT in sqlite, but should still be enforced for easier db migration (to fx postgresql, mysql)
//sqlite booleans defaults to integer, other databases might store it in TRUE and FALSE values.
db.exec(`
	CREATE TABLE IF NOT EXISTS users (
		user_id INTEGER PRIMARY KEY AUTOINCREMENT,
		email VARCHAR(255) UNIQUE NOT NULL,
		username VARCHAR(30) UNIQUE NOT NULL,
		password VARCHAR(255),
		verified_email BOOLEAN
	);
`);

//DML
//begge passwords er test
if (createDb) {
	db.exec("INSERT INTO users (email, username, password, verified_email) VALUES ('test@test.com', 'test', '$2b$14$g1qSa8e6yKxwXQKnkQgJZ.yU/nlWG1b.o.cdbUztMAJLb2MOCx3aS', '1');");
	db.exec("INSERT INTO users (email, username, password, verified_email) VALUES ('not@verified.com', 'notverified', '$2b$14$g1qSa8e6yKxwXQKnkQgJZ.yU/nlWG1b.o.cdbUztMAJLb2MOCx3aS', '0');");
};