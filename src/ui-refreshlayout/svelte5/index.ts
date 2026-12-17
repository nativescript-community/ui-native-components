// The single entry of a Svelte 5 app: `register()` for the `<uirefreshlayout>` tag and its JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { Color, EventData } from '@nativescript/core';
import type { RefreshLayoutProperties } from '..';

/** registers `<uirefreshlayout>`. The layout is only loaded when the tag is used. */
export function register() {
    registerNativeViewElement('uirefreshlayout', () => require('..').RefreshLayout);
}

// a template writes a boolean or a color as a string (`topEnabled="true"`, `indicatorColor="#ffb82b"`)
type TemplateValues<T> = { [K in keyof T]?: T[K] extends boolean | number | Color ? T[K] | string : T[K] };

// The attributes are the `RefreshLayoutProperties` of the plugin; only what a template writes differently is here.
declare global {
    namespace svelteNative.JSX {
        interface UIRefreshLayoutAttributes extends ContentViewAttributes, TemplateValues<RefreshLayoutProperties> {
            /** the pull from the top: set `refreshing` to false when the work is done */
            'on:refresh'?: (args: EventData) => void;
            onrefresh?: (args: EventData) => void;
            /** the pull from the bottom: set `bottomRefreshing` to false when the work is done */
            'on:bottomRefresh'?: (args: EventData) => void;
            onbottomRefresh?: (args: EventData) => void;
        }
        interface IntrinsicElements {
            uirefreshlayout: UIRefreshLayoutAttributes;
        }
    }
}

/** the attributes of the refresh layout, to type a tag registered under another name */
export type UIRefreshLayoutAttributes = svelteNative.JSX.UIRefreshLayoutAttributes;
