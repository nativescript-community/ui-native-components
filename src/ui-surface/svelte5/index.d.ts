// Types of the `<uisurface>` attributes for Svelte 5 (svelte-check), no runtime: `import type {} from '@nativescript-community/ui-surface/svelte5'`.
// The attributes are the `SurfaceProperties` of the plugin; only what a template writes differently is here.
import type { Color } from '@nativescript/core';
import type { SurfaceProperties } from '..';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';

declare global {
    namespace svelteNative.JSX {
        interface UISurfaceAttributes extends GridLayoutAttributes, Partial<Omit<SurfaceProperties, 'tint'>> {
            // a template writes a color as a string (`tint="#ff0000"`)
            tint?: string | Color;
        }
        interface IntrinsicElements {
            uisurface: UISurfaceAttributes;
        }
    }
}
