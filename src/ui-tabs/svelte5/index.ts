// The single entry of a Svelte 5 app: `register()` for the `<uitabs>` tag and its JSX typings.
// Its children (`<uitabstrip>`, `<uitabstripitem>`, `<uitabcontentitem>`) are registered by `@nativescript-community/ui-core-tabs/svelte5`.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { SelectedIndexChangedEventData } from '@nativescript-community/ui-core-tabs';
import type { Color } from '@nativescript/core';
import type { TabNavigationProperties } from '..';

/** registers `<uitabs>`. The tabs are only loaded when the tag is used. */
export function register() {
    registerNativeViewElement('uitabs', () => require('..').Tabs);
}

// a template writes a boolean, a number or a color as a string (`swipeEnabled="false"`, `selectedIndex="1"`)
type TemplateValues<T> = { [K in keyof T]?: T[K] extends boolean | number | Color ? T[K] | string : T[K] };

// The attributes are the `TabNavigationProperties` of the plugin; only what a template writes differently is here.
declare global {
    namespace svelteNative.JSX {
        interface UITabsAttributes extends ViewAttributes, TemplateValues<TabNavigationProperties> {
            'on:selectedIndexChanged'?: (args: SelectedIndexChangedEventData) => void;
            onselectedIndexChanged?: (args: SelectedIndexChangedEventData) => void;
        }
        interface IntrinsicElements {
            uitabs: UITabsAttributes;
        }
    }
}

/** the attributes of the tabs, to type a tag registered under another name */
export type UITabsAttributes = svelteNative.JSX.UITabsAttributes;
