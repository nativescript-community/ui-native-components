// The single entry of a Svelte 5 app: `register()` for the `<uibutton>` and `<mdbutton>` tags and their JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { ButtonProperties } from '..';

/** registers `<uibutton>` and `<mdbutton>`. The button is only loaded when a tag is used. */
export function register() {
    registerNativeViewElement('mdbutton', () => require('..').Button);
    registerNativeViewElement('uibutton', () => require('..').Button);
}

// The attributes are the `ButtonProperties` of the plugin.
declare global {
    namespace svelteNative.JSX {
        interface UIButtonAttributes extends ButtonAttributes, Partial<ButtonProperties> {}
        interface IntrinsicElements {
            mdbutton: UIButtonAttributes;
            uibutton: UIButtonAttributes;
        }
    }
}

/** the attributes of the button, to type a tag registered under another name */
export type UIButtonAttributes = svelteNative.JSX.UIButtonAttributes;
