<script>
  import { user } from "../../stores/user.js";

  let text = `You are currently logged in as ${$user?.username}.`; //get username from user store
</script>

<h1>Welcome to the Svelte App</h1>
{#if $user}
<p>{text}</p>
{:else}
<p>You are not logged in.</p>
{/if}
