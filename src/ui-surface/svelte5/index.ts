// The single entry of a Svelte 5 app: `register()` for the `<uisurface>` tag and its JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { Color } from '@nativescript/core';
import type { SurfaceProperties } from '..';

/** registers `<uisurface>`. The surface is only loaded when the tag is used. */
export function register() {
    registerNativeViewElement('uisurface', () => require('..').Surface);
}

// The attributes are the `SurfaceProperties` of the plugin; only what a template writes differently is here.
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

/** the attributes of the surface, to type a tag registered under another name */
export type UISurfaceAttributes = svelteNative.JSX.UISurfaceAttributes;
