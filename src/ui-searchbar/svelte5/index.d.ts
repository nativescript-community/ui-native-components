// Types of the `<uisearchbar>` attributes for Svelte 5 (svelte-check), no runtime: `import type {} from '@nativescript-community/ui-searchbar/svelte5'`.
// The attributes are the `SearchBarProperties` of the plugin; only what a template writes differently is here.
import type { EventData } from '@nativescript/core';
import type { SearchBarProperties } from '..';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';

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
