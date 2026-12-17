// Svelte 5 typings of `<slider>`, for @nativescript-community/svelte-native >= 5: an app only has to import this entry to get them.
import type {} from '@nativescript-community/svelte-native'; // brings in the `svelteNative.JSX` types declared below
import type { Color } from '@nativescript/core';
import type { SliderProperties } from '..';

// a template writes a color as a string, and a number can come as a string
type Attribute<Value> = Value extends Color ? string | Color : Value extends number ? number | string : Value;

// The attributes are the `SliderProperties` of the plugin.
declare global {
    namespace svelteNative.JSX {
        interface SliderAttributes extends Partial<{ [Key in keyof SliderProperties]: Attribute<SliderProperties[Key]> }> {}
    }
}
