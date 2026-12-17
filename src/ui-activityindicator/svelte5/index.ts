// Svelte 5 typings of `<activityIndicator>`, for @nativescript-community/svelte-native >= 5: an app only has to import this entry to get them.
import type {} from '@nativescript-community/svelte-native'; // brings in the `svelteNative.JSX` types declared below
import type { Color } from '@nativescript/core';
import type { ActivityIndicatorProperties } from '..';

// a template writes a color as a string, and a number can come as a string
type Attribute<Value> = Value extends Color ? string | Color : Value extends number ? number | string : Value;

// The attributes are the `ActivityIndicatorProperties` of the plugin, `busy` is declared by svelte-native.
declare global {
    namespace svelteNative.JSX {
        interface ActivityIndicatorAttributes extends Partial<{ [Key in keyof ActivityIndicatorProperties]: Attribute<ActivityIndicatorProperties[Key]> }> {}
    }
}
