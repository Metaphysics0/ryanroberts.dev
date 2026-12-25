<script lang="ts">
	// The first three are hand-picked. The rest run from most to least recently worked on.
	const projects = [
		{
			name: 'Chonerator',
			description:
				'A CHON tribute. Writes new two-guitar riffs in the feel of songs you love, plays the tab in your browser and exports to Guitar Pro.',
			url: '/chonerator',
			tech: ['SvelteKit', 'TypeScript', 'alphaTab']
		},
		{
			name: 'Songsterr Downloader',
			description:
				"The world's most popular site for Guitar Pro files. Scaled to 10,000+ daily users, ranked #1 on Google, and generates recurring revenue.",
			url: 'https://songsterr-downloader.com',
			tech: ['SvelteKit', 'Vercel']
		},
		{
			name: 'Open Tunings',
			description: 'A community-driven app for discovering and sharing open tunings on the guitar.',
			url: 'https://open-tunings.vercel.app/create',
			tech: ['SvelteKit', 'TypeScript']
		},
		{
			name: 'Fretwise.ai',
			description:
				'AI music transcription. Drop in a song or paste a link, and get playable guitar tabs and MIDI in seconds.',
			url: 'https://fretwise.ai',
			tech: ['SvelteKit', 'Cloudflare', 'Modal']
		},
		{
			name: 'TwinSpeak',
			description:
				'AI voice cloning. Upload or record a few seconds of a voice, paste a script, and get realistic speech back.',
			url: 'https://twinspeak.ai',
			tech: ['SvelteKit', 'Cloudflare', 'fal.ai']
		},
		{
			name: 'RizzGPT',
			description:
				'An all-in-one dating automation platform powered by AI to help users craft better conversations.',
			url: 'https://github.com/Metaphysics0/rizzGPT',
			tech: ['SvelteKit', 'Gemini', 'TypeScript']
		},
		{
			name: 'TLDR Summarizer',
			description:
				'A mobile app that summarizes lengthy content into quick, digestible takeaways. Live on the App Store',
			url: 'https://github.com/Metaphysics0/tldr-summarizer',
			tech: ['React Native', 'TypeScript']
		}
	];
</script>

<svelte:head>
	<title>Projects | Ryan Roberts</title>
	<meta name="description" content="Projects by Ryan Roberts" />
</svelte:head>

<div class="space-y-8">
	<h1 class="text-2xl font-semibold tracking-tight text-neutral-950">Projects</h1>

	<div class="space-y-6">
		{#each projects as project (project.name)}
			<div class="group">
				<a
					href={project.url}
					target="_blank"
					rel="external noopener noreferrer"
					class="text-lg font-medium text-neutral-950 underline underline-offset-2 transition-colors hover:text-blue-600"
				>
					{project.name}
				</a>
				<p class="mt-1 text-neutral-700">{project.description}</p>
				<div class="mt-2 flex flex-wrap gap-2">
					{#each project.tech as tech (tech)}
						<span class="rounded-full bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600">
							{tech}
						</span>
					{/each}
				</div>
			</div>
		{/each}
	</div>
</div>
