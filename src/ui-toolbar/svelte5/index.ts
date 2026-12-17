// The single entry of a Svelte 5 app: `register()` for the `<uitoolbar>` tag and its JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { EventData } from '@nativescript/core';
import type { ToolbarItemTapEventData, ToolbarProperties } from '..';

/** registers `<uitoolbar>`. The toolbar is only loaded when the tag is used. */
export function register() {
    registerNativeViewElement('uitoolbar', () => require('..').Toolbar);
}

// The attributes are the `ToolbarProperties` of the plugin.
declare global {
    namespace svelteNative.JSX {
        interface UIToolbarAttributes extends ViewAttributes, Partial<ToolbarProperties> {
            'on:itemTap'?: (args: ToolbarItemTapEventData) => void;
            onitemTap?: (args: ToolbarItemTapEventData) => void;
            'on:navigationTap'?: (args: EventData) => void;
            onnavigationTap?: (args: EventData) => void;
        }
        interface IntrinsicElements {
            uitoolbar: UIToolbarAttributes;
        }
    }
}

/** the attributes of the toolbar, to type a tag registered under another name */
export type UIToolbarAttributes = svelteNative.JSX.UIToolbarAttributes;
