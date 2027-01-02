<script lang="ts">
    import { Application, Frame } from '@nativescript/core';
    import { showBottomSheet } from '@nativescript-community/ui-bottomsheet/svelte';
    import { onDestroy } from 'svelte';
    import BottomSheetField from './BottomSheetField.svelte';
    import BottomSheetPalette from './BottomSheetPalette.svelte';
    import { appearanceOf, paletteOf } from './sheet-palette';

    let dark = false;
    let avoidKeyboard = true;
    let system = Application.systemAppearance();
    let result = '';
    let detent = '';
    $: palette = paletteOf(dark);

    const onSystemChange = (event) => (system = event.newValue);
    Application.on('systemAppearanceChanged', onSystemChange);
    onDestroy(() => Application.off('systemAppearanceChanged', onSystemChange));

    async function open(options) {
        result = String(await showBottomSheet(options));
    }

    const openPalette = () =>
        open({
            view: BottomSheetPalette,
            props: { dark, onFlip: (value) => (dark = value) },
            detents: ['content'],
            userInterfaceStyle: dark ? 'dark' : 'light',
            ...appearanceOf(dark)
        });
    const openContentField = () => open({ view: BottomSheetField, props: { title: `avoidKeyboard ${avoidKeyboard}, content` }, detents: ['content'], avoidKeyboard });
    const openThreeDetents = () =>
        open({
            view: BottomSheetField,
            props: { title: `avoidKeyboard ${avoidKeyboard}, 3 detents`, rows: 8, steps: 3 },
            detents: [{ fraction: 0.3 }, { fraction: 0.6 }, 'large'],
            initialDetentIndex: 0,
            avoidKeyboard,
            onDetentChange: (index) => (detent = `${index}`)
        });
    const openTwoDetents = () =>
        open({
            view: BottomSheetField,
            props: { title: `avoidKeyboard ${avoidKeyboard}, 2 detents`, rows: 6, steps: 2 },
            detents: ['content', 'large'],
            avoidKeyboard,
            onDetentChange: (index) => (detent = `${index}`)
        });
    const openLater = () => {
        result = 'opens in 3 s';
        setTimeout(openContentField, 3000);
    };
</script>

<page>
    <actionBar title="Sheet colours and keyboard">
        <navigationButton text="Back" android.systemIcon="ic_menu_back" on:tap={() => Frame.topmost().goBack()} />
    </actionBar>
    <scrollView backgroundColor={palette.page}>
        <stackLayout class="demo">
            <label text={`app palette: ${dark ? 'dark' : 'light'} / system: ${system}`} color={palette.text} textWrap="true" />
            <uibutton text="flip the app palette" on:tap={() => (dark = !dark)} />
            <uibutton text="sheet with backgroundColor and grabberColor, flips live" on:tap={openPalette} />

            <label class="section" text={`avoidKeyboard ${avoidKeyboard ? 'on' : 'off'}: tap the field in the sheet`} color={palette.text} textWrap="true" />
            <uibutton text="switch avoidKeyboard" variant="outline" on:tap={() => (avoidKeyboard = !avoidKeyboard)} />
            <uibutton text="detents: content" on:tap={openContentField} />
            <uibutton text="detents: content, large" on:tap={openTwoDetents} />
            <uibutton text="detents: 0.3, 0.6, large" on:tap={openThreeDetents} />

            <label class="section" text="keyboard already up: focus this field, then open" color={palette.text} textWrap="true" />
            <uitextfield variant="outline" hint="focus me first" />
            <uibutton text="open now (detents: content)" on:tap={openContentField} />
            <uibutton text="open in 3 s (detents: content)" on:tap={openLater} />
            <uibutton text="open now (detents: 0.3, 0.6, large)" on:tap={openThreeDetents} />
            <label text={`result: ${result} / detent: ${detent}`} color={palette.text} margin="12" textWrap="true" />
        </stackLayout>
    </scrollView>
</page>

<style>
    .demo {
        padding: 12;
    }
    .section {
        margin-top: 16;
        font-weight: bold;
    }
    uibutton {
        margin-top: 6;
    }
</style>
