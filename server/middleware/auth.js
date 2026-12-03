import { users } from "../db/users.js"; //fake db gemt in memory array
import db from "../db/connection.js";

import { comparePassword } from "../util/password.js";
import { hashPassword } from "../util/password.js";

export async function authLogin(req, res, next) {
	const username = req.body.username;
	const password = req.body.password;
	//returns js object
	//prepare statement first, and then replace placeholder ? with variable using .get to avoid sql injections
	const user = db.prepare("SELECT * FROM users WHERE username = ?;").get(username);

	if (!user) { //hvis user er undefined vil validpassword crash før tjekket
		return res.status(401).send({ error: "Invalid Credentials" });
	};

	const validPassword = await comparePassword(password, user.password);
	if (!validPassword) {
		return res.status(401).send({ error: "Invalid Credentials" });
	};

	if (user.verified_email === 0) {
		return res.status(403).send({ error: "Please verify your email before logging in" });
	};

	req.session.user = user.email;
	console.log("user saved in session", req.session.user);

	next();
};

export async function saveUser(req, res, next) {
	const email = req.body.email.toLowerCase().trim(); //normalize email to avoid duplicates
	const username = req.body.username;
	const password = req.body.password;

	if (!email || typeof email !== "string" || !username || typeof username !== "string" || !password || typeof password !== "string") {
		console.log("No email, username or password provided");
		return res.status(400).send({ error: "The email, username or password is not valid, please try again" });
	} else if (password.length < 8) {
		console.log("Password is too weak");
		return res.status(400).send({ error: "Password should be at least 8 characters" });
	} else if (password.length > 100) {
		console.log("Password is too long");
		return res.status(400).send({ error: "Password should not be above 100 characters" });
	};

	const findExistingEmail = db.prepare("SELECT * FROM users WHERE email = ?;").get(email);
	const findExistingUsername = db.prepare("SELECT * FROM users WHERE username = ?;").get(username);

	if (findExistingEmail) {
		console.log("Email already taken");
		return res.status(409).send({ error: `Email ${email} already taken` });
	} else if (findExistingUsername) {
		console.log("Username already taken");
		return res.status(409).send({ error: `Username ${username} already taken` });
	};

	const hashedPassword = await hashPassword(password);

	try {
		const saveUser = db.prepare("INSERT INTO users (email, username, password, verified_email) VALUES (?, ?, ?, ?);").run(email, username, hashedPassword, 0);
		console.log(saveUser);
	} catch (error) {
		console.log(error);
		return res.status(500).send({ error: "User failed to save in database" });
	}

	next();
};