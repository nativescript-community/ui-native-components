// The single entry of a Svelte 5 app: `register()` for the `<uibottomnavigation>`, `<uibottomaccessory>` and `<uibottomsearchcontent>` tags and their JSX typings.
// Its tab children (`<uitabstrip>`, `<uitabstripitem>`, `<uitabcontentitem>`) are registered by `@nativescript-community/ui-core-tabs/svelte5`.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { Color } from '@nativescript/core';
import type { BottomNavigationProperties, SearchEventData, SelectedIndexChangedEventData } from '..';

/** registers `<uibottomnavigation>`, `<uibottomaccessory>` and `<uibottomsearchcontent>`. An element is only loaded when its tag is used. */
export function register() {
    registerNativeViewElement('uibottomnavigation', () => require('..').BottomNavigation);
    registerNativeViewElement('uibottomaccessory', () => require('..').BottomAccessory);
    registerNativeViewElement('uibottomsearchcontent', () => require('..').BottomSearchContent);
}

// a template writes a boolean, a number or a color as a string (`searchTab="true"`, `selectedIndex="1"`)
type TemplateValues<T> = { [K in keyof T]?: T[K] extends boolean | number | Color ? T[K] | string : T[K] };

// The attributes are the `BottomNavigationProperties` of the plugin; only what a template writes differently is here.
declare global {
    namespace svelteNative.JSX {
        interface UIBottomNavigationAttributes extends ViewAttributes, TemplateValues<BottomNavigationProperties> {
            'on:selectedIndexChanged'?: (args: SelectedIndexChangedEventData) => void;
            onselectedIndexChanged?: (args: SelectedIndexChangedEventData) => void;
            // iOS: the text of the search tab changed, the search key of the keyboard was pressed
            'on:search'?: (args: SearchEventData) => void;
            onsearch?: (args: SearchEventData) => void;
            'on:searchSubmit'?: (args: SearchEventData) => void;
            onsearchSubmit?: (args: SearchEventData) => void;
        }
        interface UIBottomAccessoryAttributes extends ContentViewAttributes {}
        interface UIBottomSearchContentAttributes extends ContentViewAttributes {}
        interface IntrinsicElements {
            uibottomnavigation: UIBottomNavigationAttributes;
            uibottomaccessory: UIBottomAccessoryAttributes;
            uibottomsearchcontent: UIBottomSearchContentAttributes;
        }
    }
}

/** the attributes of the bottom navigation, to type a tag registered under another name */
export type UIBottomNavigationAttributes = svelteNative.JSX.UIBottomNavigationAttributes;
/** the attributes of the bottom accessory, to type a tag registered under another name */
export type UIBottomAccessoryAttributes = svelteNative.JSX.UIBottomAccessoryAttributes;
/** the attributes of the bottom search content, to type a tag registered under another name */
export type UIBottomSearchContentAttributes = svelteNative.JSX.UIBottomSearchContentAttributes;
