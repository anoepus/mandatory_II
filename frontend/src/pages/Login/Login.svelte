<script>
	import { fetchPost } from "../../util/fetch.js";

	let username = "";
	let password = "";

	function handleSubmit() {
		console.log(username);
		console.log(password);

		const response = fetchPost()
	}
</script>

<h3>Login</h3>
<form on:submit={handleSubmit}>
	<input
		bind:value={username}
		type="text"
		name="username"
		placeholder="username"
	/>
	<br>
	<input 
		bind:value={password}
		type="password"
		name="password"
		placeholder="password"
	/>
	<br>
	<button type="submit">Login</button>
</form>