import transporter from "./emailTransport.js";

import jwt from "jsonwebtoken";

export function sendVerificationLink(user) {

	const emailToken = jwt.sign({
		email: user.email
	}, process.env.JWT_ACCESS_TOKEN, {
		expiresIn: "1h"
	});

	const verificationUrl = `${process.env.HOST}/auth/verify?token=${emailToken}`;

	const options = {
		from: "", //overwrites af auth email pga gmail qurks
		to: user.email,
		subject: "Verify your email",
		html: `
			Hello ${user.username}!\n
			Please click the following link to verify your email:\n
			✨<a href="${verificationUrl}">${verificationUrl}</a>✨\n
			This link will expire in 1 hour, so please verify your email as soon as possible.\n
			Thank you for registering!\n
		`,
	};
	return transporter.sendMail(options);
};