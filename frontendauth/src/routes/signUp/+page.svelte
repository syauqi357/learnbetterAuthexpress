<script lang="ts">
	import { authClient } from '$lib/auth-client';
	import { goto } from '$app/navigation';

	let name = $state('');
	let email = $state('');
	let password = $state('');
	let error = $state('');
	let isLoading = $state(false);

	async function signUpcreate() {
		error = '';
		isLoading = true;
		const { data, error: authError } = await authClient.signUp.email({
			name,
			email,
			password
		});

		isLoading = false;

		if (authError) {
			error = authError.message ?? 'An error occurred during sign up.';
			return;
		}

		// Berhasil → redirect
		goto('/login');
	}
</script>

<div class="flex min-h-screen items-center justify-center bg-black px-4">
	<div class="w-full max-w-sm">
		<!-- Header -->
		<div class="mb-8">
			<h1 class="text-3xl font-bold text-white">Create account</h1>
		</div>

		<!-- Form -->
		<form class="space-y-6" onsubmit={signUpcreate}>
			{#if error}
				<div class="text-sm text-red-500">{error}</div>
			{/if}

			<!-- Name Input -->
			<input
				type="text"
				bind:value={name}
				placeholder="Full name"
				required
				class="w-full border-b border-gray-800 bg-black text-white placeholder-gray-700 focus:border-gray-600 focus:outline-none"
			/>

			<!-- Email Input -->
			<input
				type="email"
				bind:value={email}
				placeholder="Email address"
				required
				class="w-full border-b border-gray-800 bg-black text-white placeholder-gray-700 focus:border-gray-600 focus:outline-none"
			/>

			<!-- Password Input -->
			<input
				type="password"
				bind:value={password}
				placeholder="Password"
				required
				class="w-full border-b border-gray-800 bg-black text-white placeholder-gray-700 focus:border-gray-600 focus:outline-none"
			/>

			<!-- Sign Up Button -->
			<button
				type="submit"
				disabled={isLoading}
				class="mt-8 w-full bg-white py-2 font-semibold text-black hover:bg-gray-200 disabled:opacity-50"
			>
				{isLoading ? 'Creating account...' : 'Sign up'}
			</button>
		</form>

		<!-- Sign In Link -->
		<div class="mt-8 text-center">
			<button
				type="button"
				onclick={() => goto('/login')}
				class="text-sm text-gray-600 hover:text-gray-400"
			>
				Already have an account? <span class="font-semibold text-white">Sign in</span>
			</button>
		</div>
	</div>
</div>
