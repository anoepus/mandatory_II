<script>
	let url = "";
	import { Router, Link } from "svelte-routing";
	import { onMount } from "svelte";
	import { fetchGet } from "../../util/fetch.js";
	import { user } from "../../stores/user.js";

	onMount(async () => { //fetch user when the component is mounted (refreshed)
		const response = await fetchGet("/auth");
		user.set(response.data ?? null); //set user to null if undefined
	});
</script>

<Router {url}>
	<nav>
		<Link to="/">Home</Link>
		{#if $user}
		<Link to="/logout">Logout</Link>
		{:else}
		<Link to="/login">Login</Link>
		<Link to="/signup">Signup</Link>
		{/if}
  	</nav>
</Router>