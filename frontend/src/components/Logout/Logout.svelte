<script>
  import { fetchGet } from "../../util/fetch.js";
  import { navigate } from "svelte-routing";

  async function handleLogout() {
    const response = await fetchGet("/auth/logout");
    console.log(response);
    if (response.data) {
      navigate("/");
    } else {
      alert("Logout failed. Please try again.");
    }
  }

  handleLogout();
</script>
