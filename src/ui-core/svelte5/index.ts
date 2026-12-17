// Svelte 5 typings of the attributes ui-core adds to every element (no tag, so no `register()`): `import '@nativescript-community/ui-core/svelte5'`.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import type { Color } from '@nativescript/core';
import type { ViewMaterialProperties } from '..';

// a template writes a number or a color as a string (`elevation="4"`, `rippleColor="#ffb82b"`)
type TemplateValues<T> = { [K in keyof T]?: T[K] extends number | Color ? T[K] | string : T[K] };

// The attributes are the `ViewMaterialProperties` of the plugin (what `installMixins()` adds to every View).
declare global {
    namespace svelteNative.JSX {
        interface ViewAttributes extends TemplateValues<ViewMaterialProperties> {}
    }
}

/** the attributes ui-core adds to every element */
export type ViewMaterialAttributes = TemplateValues<ViewMaterialProperties>;
