<script lang="ts">
    import { closeBottomSheet } from '@nativescript-community/ui-bottomsheet/svelte';
    import { appearanceOf, paletteOf } from './sheet-palette';
    export let dark = false;
    export let onFlip: (dark: boolean) => void = () => {};
    let sheet;
    $: palette = paletteOf(dark);

    function flip() {
        dark = !dark;
        onFlip(dark);
        sheet.updateBottomSheetAppearance(appearanceOf(dark));
    }
</script>

<stackLayout class="sheet" backgroundColor={palette.backgroundColor} on:loaded={(e) => (sheet = e.object)}>
    <label text="Surface colours" fontSize="20" fontWeight="bold" color={palette.text} />
    <label text={`app palette: ${dark ? 'dark' : 'light'}, the sheet follows it live`} textWrap="true" color={palette.text} />
    <gridLayout rows="auto" columns="*,*">
        <uibutton text="flip palette" on:tap={flip} />
        <uibutton col="1" text="close" on:tap={() => closeBottomSheet()} />
    </gridLayout>
</stackLayout>

<style>
    .sheet {
        padding: 16;
    }
</style>
