<script>
	import { fetchPost } from "../../util/fetch.js";
	import { navigate } from "svelte-routing";
	import { Toaster, toast } from 'svelte-sonner';
	import { user } from "../../stores/user.js";

	let username = "";
	let password = "";

	async function handleSubmit() {
		const response = await fetchPost(
			"/auth/login",
			{
				username: username,
				password: password
			}
		);
		if(response.error) {
			toast.error(response.error);
			return
		};
		if (response.data) {
			user.set(response.data);
			toast.success("Login successful!");
			navigate("/");

		};
	}
</script>
<Toaster />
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