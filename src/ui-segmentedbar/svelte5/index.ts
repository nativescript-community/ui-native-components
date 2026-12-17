// Svelte 5 typings of `<segmentedbar>` and `<segmentedbaritem>`, for @nativescript-community/svelte-native >= 5: an app only has to import this entry to get them.
import type {} from '@nativescript-community/svelte-native'; // brings in the `svelteNative.JSX` types declared below
import type { Color } from '@nativescript/core';
import type { SegmentedBarItemProperties, SegmentedBarProperties } from '..';

// a template writes a color as a string, and a number can come as a string
type Attribute<Value> = Value extends Color ? string | Color : Value extends number ? number | string : Value;

// The attributes are the `SegmentedBarProperties` and `SegmentedBarItemProperties` of the plugin, added to the ones of the core
// `segmentedBar` and `segmentedBarItem`. The app registers the elements in lowercase: svelte-check needs those names too.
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
