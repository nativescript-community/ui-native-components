// The single entry of a Svelte 5 app: `register()` for the `<textview>` and `<uitextview>` tags and their JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { Color, EventData } from '@nativescript/core';
import type { TextView, TextViewPluginProperties } from '..';

/** registers `<textview>` (in place of the core one) and `<uitextview>`. The text view is only loaded when a tag is used. */
export function register() {
    registerNativeViewElement('textview', () => require('..').TextView, null, {}, { override: true });
    registerNativeViewElement('uitextview', () => require('..').TextView);
}

// a template writes a boolean, a number or a color as a string (`floating="false"`, `counterMaxLength="12"`)
type TemplateValues<T> = { [K in keyof T]?: T[K] extends boolean | number | Color ? T[K] | string : T[K] };

// The attributes are the `TextViewPluginProperties` of the plugin; only what a template writes differently is here.
declare global {
    namespace svelteNative.JSX {
        interface UITextViewAttributes extends TextViewAttributes, TemplateValues<TextViewPluginProperties>, Partial<Pick<TextView, 'isScrollEnabled'>> {
            placeholder?: string;
            'on:returnPress'?: (args: EventData) => void;
            onreturnPress?: (args: EventData) => void;
            'on:focus'?: (args: EventData) => void;
            onfocus?: (args: EventData) => void;
            'on:blur'?: (args: EventData) => void;
            onblur?: (args: EventData) => void;
        }
        interface IntrinsicElements {
            textview: UITextViewAttributes;
            uitextview: UITextViewAttributes;
        }
    }
}

/** the attributes of the text view, to type a tag registered under another name */
export type UITextViewAttributes = svelteNative.JSX.UITextViewAttributes;
