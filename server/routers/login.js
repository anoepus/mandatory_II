import { Router } from "express";
const router = Router();

import db from "../db/connection.js";

import { authLogin } from '../middleware/auth.js'

router.post("/auth/login", authLogin, (req, res) => {
    res.send({ data: req.session.user });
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
	
    res.send({ data: user });
});

export default router;