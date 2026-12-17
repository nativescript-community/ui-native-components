// Svelte 5 typings of `<checkbox>`, for @nativescript-community/svelte-native >= 5: an app only has to import this entry to get them.
import type {} from '@nativescript-community/svelte-native'; // brings in the `svelteNative.JSX` types declared below
import type { Color, PropertyChangeData } from '@nativescript/core';
import type { CheckBoxProperties } from '..';

// a template writes a color as a string, and a number can come as a string
type Attribute<Value> = Value extends Color ? string | Color : Value extends number ? number | string : Value;

// The attributes are the `CheckBoxProperties` of the plugin; only the events are written here.
declare global {
    namespace svelteNative.JSX {
        interface CheckBoxAttributes extends ViewAttributes, Partial<{ [Key in keyof CheckBoxProperties]: Attribute<CheckBoxProperties[Key]> }> {
            /** the user toggled the checkbox, or `checked` changed */
            'on:checkedChange'?: (args: PropertyChangeData) => void;
            oncheckedChange?: (args: PropertyChangeData) => void;
            'on:indeterminateChange'?: (args: PropertyChangeData) => void;
            onindeterminateChange?: (args: PropertyChangeData) => void;
        }
        interface IntrinsicElements {
            checkbox: CheckBoxAttributes;
        }
    }
}
