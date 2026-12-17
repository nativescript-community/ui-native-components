// The single entry of a Svelte 5 app: `register()` for the `<uifloatingactionbutton>` tag and its JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { FloatingActionButtonProperties } from '..';

/** registers `<uifloatingactionbutton>`. The button is only loaded when the tag is used. */
export function register() {
    registerNativeViewElement('uifloatingactionbutton', () => require('..').FloatingActionButton);
}

// The attributes are the `FloatingActionButtonProperties` of the plugin.
declare global {
    namespace svelteNative.JSX {
        // `color` is the one of the core attributes: it accepts a string
        interface UIFloatingActionButtonAttributes extends ButtonAttributes, Partial<Omit<FloatingActionButtonProperties, 'color'>> {}
        interface IntrinsicElements {
            uifloatingactionbutton: UIFloatingActionButtonAttributes;
        }
    }
}

/** the attributes of the floating action button, to type a tag registered under another name */
export type UIFloatingActionButtonAttributes = svelteNative.JSX.UIFloatingActionButtonAttributes;
