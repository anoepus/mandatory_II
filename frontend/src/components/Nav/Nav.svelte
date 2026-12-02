<script>
	let url = "";
	import { Router, Link } from "svelte-routing";
</script>

<Router {url}>
	<nav>
		<Link to="/">Home</Link>
		<Link to="/login">Login</Link>
		<Link to="/signup">Signup</Link>
		<Link to="/logout">Logout</Link>
  	</nav>
</Router>