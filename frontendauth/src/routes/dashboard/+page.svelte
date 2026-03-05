<script lang="ts">
	import { browser } from '$app/environment';
	import { goto } from '$app/navigation';
	import { authClient } from '$lib/auth-client';

	let session: any = $state(null);
	let loading = $state(true);

	if (browser) {
		authClient.getSession().then((res) => {
			if (!res.data) {
				goto('/login');
				return;
			}
			session = res.data;
			loading = false;
		});
	}

	async function handleSignOut() {
		await authClient.signOut();
		goto('/login');
	}
</script>

<div class="min-h-screen bg-black text-white">
	<!-- Navbar -->
	<nav class="sticky top-0 z-50 border-b border-gray-800 bg-black/50 backdrop-blur-xl">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="flex h-16 items-center justify-between">
				<div class="flex shrink-0 items-center">
					<span
						class="bg-linear-to-r from-white to-gray-400 bg-clip-text text-xl font-bold text-transparent"
						>Dashboard</span
					>
				</div>
				<div>
					{#if !loading && session}
						<div class="flex items-center gap-4">
							<div class="text-sm text-gray-400">
								{session.user.email}
							</div>
							<button
								onclick={handleSignOut}
								class=" bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-gray-200"
							>
								Sign Out
							</button>
						</div>
					{/if}
				</div>
			</div>
		</div>
	</nav>

	<!-- Main Content -->
	<main class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
		{#if loading}
			<div class="flex h-64 items-center justify-center">
				<div class="h-8 w-8 animate-spin rounded-full border-b-2 border-white"></div>
			</div>
		{:else}
			<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				<!-- Welcome Card -->
				<div class="col-span-full border border-gray-800 bg-gray-900/50 p-8">
					<h1 class="mb-2 text-3xl font-bold">Welcome back, {session.user.name}!</h1>
					<p class="text-gray-400">This is your dashboard overview.</p>
				</div>

			</div>
		{/if}
	</main>
</div>
