<script lang="ts">
    import { closeBottomSheet } from '@nativescript-community/ui-bottomsheet/svelte';
    export let title = 'Sheet with a field';
    export let rows = 3;
    export let steps = 0;
    let sheet;
</script>

<stackLayout class="sheet" on:loaded={(e) => (sheet = e.object)}>
    <label text={title} fontSize="20" fontWeight="bold" />
    <uitextfield variant="outline" hint="Type here" />
    {#if steps > 1}
        <stackLayout orientation="horizontal">
            {#each Array(steps) as _, index}
                <uibutton text={`detent ${index}`} variant="flat" on:tap={() => sheet.setBottomSheetDetentIndex(index)} />
            {/each}
        </stackLayout>
    {/if}
    {#each Array(rows) as _, index}
        <label text={`item ${index + 1}`} padding="8" />
    {/each}
    <uibutton text="close" on:tap={() => closeBottomSheet()} />
</stackLayout>

<style>
    .sheet {
        padding: 16;
    }
</style>
