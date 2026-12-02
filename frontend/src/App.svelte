<script>
  	import { Router, Route, Link } from "svelte-routing";
  	import Login from "./pages/Login/Login.svelte";
  	import Signup from "./pages/Signup/Signup.svelte";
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
    	<Route path="/">
	  	<h1>Welcome to the Svelte App</h1>
    	</Route>
    	<Route path="/login"><Login /></Route>
    	<Route path="/signup"><Signup /></Route>
  	</div>
</Router>
