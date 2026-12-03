import { Router } from "express";
const router = Router();

import db from "../db/connection.js";

import { authLogin } from '../middleware/auth.js'

router.post("/auth/login", authLogin, (req, res) => {

	const user = db.prepare("SELECT * FROM users WHERE email = ?;").get(req.session.user);

	if (!user) {
		return res.status(401).send({ error: "Unauthorized, please login" });
	};

	res.send({ data: user });
});

router.get("/auth/logout", (req, res) => {
	req.session.destroy();
	res.send({ data: "logged out successfully" });
});

router.get("/auth", (req, res) => {
	if (!req.session.user) {
		return res.status(401).send({ error: "Unauthorized, please login" });
	};

	const user = db.prepare("SELECT * FROM users WHERE email = ?;").get(req.session.user);

	if (!user) {
		return res.status(401).send({ error: "Unauthorized, please login" });
	};

	if (user.verified_email === 0) {
		return res.status(403).send({ error: "Please verify your email" });
	};

	res.send({ data: user });
});

export default router;