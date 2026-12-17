// The single entry of a Svelte 5 app: `register()` for the `<progress>` element and its JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { Color } from '@nativescript/core';
import type { ProgressProperties } from '..';

/** registers `<progress>`. Nothing of the plugin is loaded until the tag is used */
export function register() {
    registerNativeViewElement('progress', () => require('..').Progress);
}

// a template writes a color as a string, and a number can come as a string
type Attribute<Value> = Value extends Color ? string | Color : Value extends number ? number | string : Value;

// The attributes are the `ProgressProperties` of the plugin.
declare global {
    namespace svelteNative.JSX {
        interface ProgressAttributes extends Partial<{ [Key in keyof ProgressProperties]: Attribute<ProgressProperties[Key]> }> {
            padding?: number | string;
        }
    }
}

/** the attributes of `<progress>`, to type it when it is registered under another name */
export type ProgressAttributes = svelteNative.JSX.ProgressAttributes;
