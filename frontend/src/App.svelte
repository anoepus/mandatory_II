<script>
  	import { Router, Route } from "svelte-routing";
	import Nav from "./components/Nav/Nav.svelte";
  	import Login from "./pages/Login/Login.svelte";
  	import Signup from "./pages/Signup/Signup.svelte";
	import Homepage from "./pages/Homepage/Homepage.svelte";
	import Logout from "./components/Logout/Logout.svelte";
	import { Toaster } from 'svelte-sonner';
  	export let url = "";
</script>

<Toaster />

<Nav />

<Router {url}>
  	<div>
    	<Route path="/"><Homepage /></Route>
    	<Route path="/login"><Login /></Route>
    	<Route path="/signup"><Signup /></Route>
		<Route path="/logout"><Logout /></Route>
  	</div>
</Router>