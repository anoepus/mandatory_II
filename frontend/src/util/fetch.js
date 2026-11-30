const BASE_URL = "http://localhost:8080"

export async function fetchGet (endpoint = "") {
	const response = await fetch(BASE_URL + endpoint, {
			credentials: 'include'
	});
	return await response.json();
};

export async function fetchPost (endpoint = "", body = {}) {
	const response = await fetch(BASE_URL + endpoint, {
		method: "POST",
		credentials: "include", //Tager session id i browser og sender det afsted ved hvert request.
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(body)
	});
	return await response.json();
};