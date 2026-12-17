// The single entry of a Svelte 5 app: `register()` for the `<activityIndicator>` element and its JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { Color } from '@nativescript/core';
import type { ActivityIndicatorProperties } from '..';

/** registers `<activityIndicator>`. Nothing of the plugin is loaded until the tag is used */
export function register() {
    registerNativeViewElement('activityIndicator', () => require('..').ActivityIndicator);
}

// a template writes a color as a string, and a number can come as a string
type Attribute<Value> = Value extends Color ? string | Color : Value extends number ? number | string : Value;

// The attributes are the `ActivityIndicatorProperties` of the plugin, `busy` is declared by svelte-native.
declare global {
    namespace svelteNative.JSX {
        interface ActivityIndicatorAttributes extends Partial<{ [Key in keyof ActivityIndicatorProperties]: Attribute<ActivityIndicatorProperties[Key]> }> {}
    }
}

/** the attributes of `<activityIndicator>`, to type it when it is registered under another name */
export type ActivityIndicatorAttributes = svelteNative.JSX.ActivityIndicatorAttributes;
