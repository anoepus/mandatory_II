<script>
	import { fetchGet } from "../../util/fetch.js";
	let username = "";
	let text = "You are not logged in.";

	async function fetchAuth() {
		const response = await fetchGet("/auth");
		if (response.data) {
			username = response.data.username;
			text = `You are currently logged in as ${username}.`;
		} else {
			console.error("Failed to fetch username");
		}
	}

	fetchAuth();
</script>

<h1>Welcome to the Svelte App</h1>
<p>{text}</p>