<script>
	import { goto } from "$app/navigation";
  import { authClient } from "$lib/auth-client"

  let email = $state("")
  let password = $state("")
  let error = $state("")
  let isLoading = $state(false)

  async function handleLogin() {
    error = ''
    isLoading = true
    const { data, error: authError } = await authClient.signIn.email({
      email,
      password
    })

    isLoading = false

    if (authError) {
      error = authError.message??'An error occurred during sign in.'
      return
    }

    // Berhasil → redirect
    window.location.href = "/dashboard"
  }

  function createAccwithSignup(){
    goto('/signUp')
  }
</script>

<div class="flex min-h-screen items-center justify-center bg-black px-4">
  <div class="w-full max-w-sm">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-4xl font-bold text-white">Sign in</h1>
    </div>

    <!-- Form -->
    <form class="space-y-6" onsubmit={handleLogin}>
      {#if error}
        <div class="text-sm text-red-500">{error}</div>
      {/if}

      <!-- Email Input -->
      <div>
        <input
          type="email"
          bind:value={email}
          placeholder="Email address"
          required
          class="w-full border-0 border-b border-gray-800 bg-black px-0 py-2 text-white placeholder-gray-700 focus:border-gray-600 focus:outline-none focus:ring-0"
        />
      </div>

      <!-- Password Input -->
      <div>
        <input
          type="password"
          bind:value={password}
          placeholder="Password"
          required
          class="w-full border-0 border-b border-gray-800 bg-black px-0 py-2 text-white placeholder-gray-700 focus:border-gray-600 focus:outline-none focus:ring-0"
        />
      </div>

      <!-- Sign In Button -->
      <button
        type="submit"
        disabled={isLoading}
        class="mt-8 w-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? "Signing in..." : "Sign in"}
      </button>
    </form>

    <!-- Sign Up Link -->
    <div class="mt-8 text-center">
      <button
        type="button"
        onclick={createAccwithSignup}
        class="text-sm text-gray-600 hover:text-gray-400"
      >
        Don't have an account? <span class="font-semibold text-white">Sign up</span>
      </button>
    </div>
  </div>
</div>