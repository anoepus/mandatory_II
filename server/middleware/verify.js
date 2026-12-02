import { users } from "../db/users.js"; //fake db gemt in memory array
import db from "../db/connection.js";

import jwt from "jsonwebtoken";
import { sendVerificationLink } from "../util/sendEmail.js";

export function sendVerificationEmail(req, res, next) {
	const email = req.body.email.toLowerCase().trim();

	const user = db.prepare("SELECT * FROM users WHERE email = ?;").get(email);

	if (user === undefined || user.email !== email) {
		console.log("Cant find user in db");
		return res.status(404).send({ data: "User not found! Contact admin" });
	};

	sendVerificationLink(user);

	next();
}

export function verifyEmail(req, res, next) {
	const jwtToken = req.query;
	const decodedEmail = jwt.verify(jwtToken.token, process.env.JWT_ACCESS_TOKEN);

	const user = db.prepare("SELECT * FROM users WHERE email = ?;").get(decodedEmail.email);
	if (!user) {
		console.log("User was not created successfully");
		return res.status(404).send({ data: "User not found! Try registering again" });
	};

	try {
		const updateUser = db.prepare("UPDATE users SET verified_email = TRUE WHERE email = ?;").run(user.email);
		console.log(updateUser);
	} catch (error) {
		console.log(error);
		return res.status(500).send({ data: "Failed to update user" });
	};

	next();
}