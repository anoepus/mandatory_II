<script>
	import { fetchPost } from "../../util/fetch.js";
	let email = "";
	let username = "";
	let password = "";

	async function handleSubmit() {
		console.log(email);
		console.log(username);
		console.log(password);

		const response = await fetchPost(
			"/auth/register",
			{
				email: email,
				username: username,
				password: password
			}
		);
		console.log(response);
	}
</script>

<h3>Signup</h3>
<form on:submit|preventDefault={handleSubmit}>
	<input
		bind:value={email}
		type="text"
		name="email"
		placeholder="email"
		required
	/>
	<br>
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
	<button type="submit">Sign up</button>
</form>