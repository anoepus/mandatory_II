<script>
	import {Router, Route, Link} from 'svelte-routing';
	import Login from './pages/Login/Login.svelte'
	export let url = "";
</script>

<Router {url}>
	<nav>
		<Link to="/">Home</Link>
		<Link to="/login">Login</Link>
		<Link to="/signup">Signup</Link>
		<Link to="/logout">Logout</Link>
	</nav>
	<div>
		<Login />
	</div>
</Router>