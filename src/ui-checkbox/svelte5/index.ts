// The single entry of a Svelte 5 app: `register()` for the `<checkbox>` element and its JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { Color, PropertyChangeData } from '@nativescript/core';
import type { CheckBoxProperties } from '..';

/** registers `<checkbox>`. Nothing of the plugin is loaded until the tag is used */
export function register() {
    registerNativeViewElement('checkbox', () => require('..').CheckBox);
}

// a template writes a color as a string, and a number can come as a string
type Attribute<Value> = Value extends Color ? string | Color : Value extends number ? number | string : Value;

// The attributes are the `CheckBoxProperties` of the plugin; only the events are written here.
declare global {
    namespace svelteNative.JSX {
        interface CheckBoxAttributes extends ViewAttributes, Partial<{ [Key in keyof CheckBoxProperties]: Attribute<CheckBoxProperties[Key]> }> {
            /** the user toggled the checkbox, or `checked` changed */
            'on:checkedChange'?: (args: PropertyChangeData) => void;
            'on:indeterminateChange'?: (args: PropertyChangeData) => void;
        }
        interface IntrinsicElements {
            checkbox: CheckBoxAttributes;
        }
    }
}

/** the attributes of `<checkbox>`, to type it when it is registered under another name */
export type CheckBoxAttributes = svelteNative.JSX.CheckBoxAttributes;
