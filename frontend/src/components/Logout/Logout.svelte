<script>
  import { fetchGet } from "../../util/fetch.js";
  import { navigate } from "svelte-routing";

  import { user } from "../../stores/user.js";

  async function handleLogout() {
    const response = await fetchGet("/auth/logout");
    console.log(response);
    if (response.data) {
      user.set(null);
      navigate("/");
    } else {
      alert("Logout failed. Please try again.");
    }
  }

  handleLogout();
</script>
