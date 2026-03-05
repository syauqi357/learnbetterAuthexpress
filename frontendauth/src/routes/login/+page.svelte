<script>
  import { authClient } from "$lib/auth-client"

  let email = $state("")
  let password = $state("")

  async function handleLogin() {
    const { data, error } = await authClient.signIn.email({
      email,
      password
    })

    if (error) {
      console.log(error.message) // tampilin error ke user
      return
    }

    // Berhasil → redirect
    window.location.href = "/dashboard"
  }
</script>

<input bind:value={email} type="email" placeholder="Email" />
<input bind:value={password} type="password" placeholder="Password" />
<button onclick={handleLogin}>Login</button>