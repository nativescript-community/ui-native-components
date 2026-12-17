// The single entry of a Svelte 5 app: `register()` for the `<uisearchbar>` tag and its JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { EventData } from '@nativescript/core';
import type { SearchBarProperties } from '..';

/** registers `<uisearchbar>`. The search bar is only loaded when the tag is used. */
export function register() {
    registerNativeViewElement('uisearchbar', () => require('..').SearchBar);
}

// The attributes are the `SearchBarProperties` of the plugin; only what a template writes differently is here.
declare global {
    namespace svelteNative.JSX {
        interface UISearchBarAttributes extends SearchBarAttributes, Partial<SearchBarProperties> {
            'on:clear'?: (args: EventData) => void;
            onclear?: (args: EventData) => void;
        }
        interface IntrinsicElements {
            uisearchbar: UISearchBarAttributes;
        }
    }
}

/** the attributes of the search bar, to type a tag registered under another name */
export type UISearchBarAttributes = svelteNative.JSX.UISearchBarAttributes;
