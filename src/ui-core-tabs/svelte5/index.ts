// The single entry of a Svelte 5 app: `register()` for the `<uitabstrip>`, `<uitabstripitem>` and `<uitabcontentitem>` tags and their JSX typings.
// They are the children of `<uitabs>` (`ui-tabs`) and `<uibottomnavigation>` (`ui-bottom-navigation`).
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { Color, EventData } from '@nativescript/core';
import type { TabStripItemProperties, TabStripItemTapEventData, TabStripProperties } from '..';

/** registers `<uitabstrip>`, `<uitabstripitem>` and `<uitabcontentitem>`. An element is only loaded when its tag is used. */
export function register() {
    registerNativeViewElement('uitabstrip', () => require('..').TabStrip);
    registerNativeViewElement('uitabstripitem', () => require('..').TabStripItem);
    registerNativeViewElement('uitabcontentitem', () => require('..').TabContentItem);
}

// a template writes a boolean, a number or a color as a string (`isIconSizeFixed="false"`, `highlightColor="#ff0000"`)
type TemplateValues<T> = { [K in keyof T]?: T[K] extends boolean | number | Color ? T[K] | string : T[K] };

// The attributes are the `*Properties` of the plugin; only what a template writes differently is here.
declare global {
    namespace svelteNative.JSX {
        interface UITabStripAttributes extends ViewAttributes, TemplateValues<TabStripProperties> {
            'on:itemTap'?: (args: TabStripItemTapEventData) => void;
            onitemTap?: (args: TabStripItemTapEventData) => void;
        }
        // the `tap` of an item is the one of `ViewAttributes`
        interface UITabStripItemAttributes extends ViewAttributes, Partial<TabStripItemProperties> {
            'on:select'?: (args: EventData) => void;
            onselect?: (args: EventData) => void;
            'on:unselect'?: (args: EventData) => void;
            onunselect?: (args: EventData) => void;
        }
        interface UITabContentItemAttributes extends ContentViewAttributes {}
        interface IntrinsicElements {
            uitabstrip: UITabStripAttributes;
            uitabstripitem: UITabStripItemAttributes;
            uitabcontentitem: UITabContentItemAttributes;
        }
    }
}

/** the attributes of the tab strip, to type a tag registered under another name */
export type UITabStripAttributes = svelteNative.JSX.UITabStripAttributes;
/** the attributes of the tab strip item, to type a tag registered under another name */
export type UITabStripItemAttributes = svelteNative.JSX.UITabStripItemAttributes;
/** the attributes of the tab content item, to type a tag registered under another name */
export type UITabContentItemAttributes = svelteNative.JSX.UITabContentItemAttributes;
