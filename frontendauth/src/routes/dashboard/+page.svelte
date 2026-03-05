<script>
	import { browser } from '$app/environment';
	import { goto } from '$app/navigation';
	import { authClient } from '$lib/auth-client';

	let session = $state(null);

	if (browser) {
		authClient.getSession().then((res) => {
			if (!res.data) {
				goto("/login");
				return;
			}
			session = res.data;  
		});
	}
</script>

<div>
	this is dasboard page.svelte file wanna go out?

	<div>
		{#if session.data}
			<div>
				<p>
					{session.data.user.name}
				</p>
				<button
					onclick={async () => {
						await authClient.signOut();
					}}
				>
					Sign Out
				</button>
			</div>
		{/if}
	</div>
</div>
