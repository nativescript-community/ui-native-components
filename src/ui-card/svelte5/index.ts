// The single entry of a Svelte 5 app: `register()` for the `<uicard>` tag and its JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { CardProperties } from '..';

/** registers `<uicard>`. The card is only loaded when the tag is used. */
export function register() {
    registerNativeViewElement('uicard', () => require('..').Card);
}

// The attributes are the `CardProperties` of the plugin.
declare global {
    namespace svelteNative.JSX {
        interface UICardAttributes extends ContentViewAttributes, Partial<CardProperties> {}
        interface IntrinsicElements {
            uicard: UICardAttributes;
        }
    }
}

/** the attributes of the card, to type a tag registered under another name */
export type UICardAttributes = svelteNative.JSX.UICardAttributes;
