// The single entry of a Svelte 5 app: `register()` for the `<uibottomnavigationbar>` and `<uibottomnavigationtab>` tags and their JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { Color } from '@nativescript/core';
import type { BottomNavigationBarProperties, BottomNavigationTabProperties, TabPressedEventData, TabReselectedEventData, TabSelectedEventData, TitleVisibility } from '..';

/** registers `<uibottomnavigationbar>` and `<uibottomnavigationtab>`. An element is only loaded when its tag is used. */
export function register() {
    registerNativeViewElement('uibottomnavigationbar', () => require('..').BottomNavigationBar);
    registerNativeViewElement('uibottomnavigationtab', () => require('..').BottomNavigationTab);
}

// a template writes a boolean, a number or a color as a string (`autoClearBadge="false"`, `activeColor="#ff0000"`)
type TemplateValues<T> = { [K in keyof T]?: T[K] extends boolean | number | Color ? T[K] | string : T[K] };

// The attributes are the `*Properties` of the plugin; only what a template writes differently is here.
declare global {
    namespace svelteNative.JSX {
        interface UIBottomNavigationBarAttributes extends ViewAttributes, TemplateValues<Omit<BottomNavigationBarProperties, 'titleVisibility'>> {
            // the names of `TitleVisibility`
            titleVisibility?: TitleVisibility | 'selected' | 'always' | 'never';
            'on:tabPressed'?: (args: TabPressedEventData) => void;
            ontabPressed?: (args: TabPressedEventData) => void;
            'on:tabSelected'?: (args: TabSelectedEventData) => void;
            ontabSelected?: (args: TabSelectedEventData) => void;
            'on:tabReselected'?: (args: TabReselectedEventData) => void;
            ontabReselected?: (args: TabReselectedEventData) => void;
        }
        interface UIBottomNavigationTabAttributes extends ViewAttributes, TemplateValues<BottomNavigationTabProperties> {}
        interface IntrinsicElements {
            uibottomnavigationbar: UIBottomNavigationBarAttributes;
            uibottomnavigationtab: UIBottomNavigationTabAttributes;
        }
    }
}

/** the attributes of the bottom navigation bar, to type a tag registered under another name */
export type UIBottomNavigationBarAttributes = svelteNative.JSX.UIBottomNavigationBarAttributes;
/** the attributes of the bottom navigation tab, to type a tag registered under another name */
export type UIBottomNavigationTabAttributes = svelteNative.JSX.UIBottomNavigationTabAttributes;
