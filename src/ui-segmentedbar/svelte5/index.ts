// The single entry of a Svelte 5 app: `register()` for the `<segmentedbar>` and `<segmentedbaritem>` elements and their JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { NativeElementPropType, registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { Color } from '@nativescript/core';
import type { SegmentedBarItemProperties, SegmentedBarProperties } from '..';

/** registers `<segmentedbar>` and `<segmentedbaritem>` (its `items`). Nothing of the plugin is loaded until a tag is used */
export function register() {
    registerNativeViewElement('segmentedbar', () => require('..').SegmentedBar, null, { items: NativeElementPropType.Array });
    registerNativeViewElement('segmentedbaritem', () => require('..').SegmentedBarItem, 'items');
}

// a template writes a color as a string, and a number can come as a string
type Attribute<Value> = Value extends Color ? string | Color : Value extends number ? number | string : Value;

// The attributes are the `SegmentedBarProperties` and `SegmentedBarItemProperties` of the plugin, added to the ones of the core
// `segmentedBar` and `segmentedBarItem`. The elements are declared in lowercase too: that is how they are registered.
declare global {
    namespace svelteNative.JSX {
        interface SegmentedBarAttributes extends Partial<{ [Key in keyof SegmentedBarProperties]: Attribute<SegmentedBarProperties[Key]> }> {}
        interface SegmentedBarItemAttributes extends Partial<{ [Key in keyof SegmentedBarItemProperties]: Attribute<SegmentedBarItemProperties[Key]> }> {}
        interface IntrinsicElements {
            segmentedbar: SegmentedBarAttributes;
            segmentedbaritem: SegmentedBarItemAttributes;
        }
    }
}

/** the attributes of `<segmentedbar>`, to type it when it is registered under another name */
export type SegmentedBarAttributes = svelteNative.JSX.SegmentedBarAttributes;
/** the attributes of `<segmentedbaritem>`, to type it when it is registered under another name */
export type SegmentedBarItemAttributes = svelteNative.JSX.SegmentedBarItemAttributes;
