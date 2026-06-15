<script lang="ts">
	import type { PageProps } from './$types';
    import { getTokens } from "./data.remote";

	let { data }: PageProps = $props();
    const tokens = $derived(getTokens(data.id));
</script>

<div class="wrapper">
    {#await tokens}
        Loading...
    {:then content}
        {#if content.tokens.length < 1}
            {content.reasoning}
        {/if}
        {@html content.tokens}
    {:catch}
        Error loading content.
    {/await}
</div>

<style>
    .wrapper {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        font-family: system-ui, -apple-system, sans-serif;
    }
</style>
