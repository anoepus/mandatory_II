<script>
	import { fetchPost } from "../../util/fetch.js";

	let username = "";
	let password = "";

	async function handleSubmit() {
		console.log(username);
		console.log(password);

		const response = await fetchPost(
			"/auth/login",
			{
				username: username,
				password: password
			}
		);
		console.log(response);
	}
</script>

<h3>Login</h3>
<form on:submit|preventDefault={handleSubmit}>
	<input
		bind:value={username}
		type="text"
		name="username"
		placeholder="username"
		required
	/>
	<br>
	<input 
		bind:value={password}
		type="password"
		name="password"
		placeholder="password"
		required
	/>
	<br>
	<button type="submit">Login</button>
</form>