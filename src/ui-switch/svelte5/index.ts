// The single entry of a Svelte 5 app: `register()` for the `<switch>` element and its JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { Color } from '@nativescript/core';
import type { SwitchProperties } from '..';

/** registers `<switch>`. Nothing of the plugin is loaded until the tag is used */
export function register() {
    registerNativeViewElement('Switch', () => require('..').Switch);
}

// a template writes a color as a string, and a number can come as a string
type Attribute<Value> = Value extends Color ? string | Color : Value extends number ? number | string : Value;

// The attributes are the `SwitchProperties` of the plugin.
declare global {
    namespace svelteNative.JSX {
        interface SwitchAttributes extends Partial<{ [Key in keyof SwitchProperties]: Attribute<SwitchProperties[Key]> }> {}
    }
}

/** the attributes of `<switch>`, to type it when it is registered under another name */
export type SwitchAttributes = svelteNative.JSX.SwitchAttributes;
