<script>
	import { fetchPost } from "../../util/fetch.js";
	import { navigate } from "svelte-routing";
	import { Toaster, toast } from 'svelte-sonner';
	
	let email = "";
	let username = "";
	let password = "";

	async function handleSubmit() {
		console.log(email);
		console.log(username);
		console.log(password);

		if (password.length < 8) {
			alert("Password must be at least 8 characters long.");
		};

		const response = await fetchPost(
			"/auth/register",
			{
				email: email,
				username: username,
				password: password
			}
		);
		if (response.error) {
			toast.error(response.error);
			return
		};
		if (response.data) {
			toast("Please verify your email before logging in.");
			navigate("/login");
		};
		console.log(response);
	}
</script>
<Toaster />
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