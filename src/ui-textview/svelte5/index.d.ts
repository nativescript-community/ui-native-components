// Types of the `<textview>` and `<uitextview>` attributes for Svelte 5 (svelte-check), no runtime: `import type {} from '@nativescript-community/ui-textview/svelte5'`.
// The attributes are the `TextViewPluginProperties` of the plugin; only what a template writes differently is here.
import type { Color, EventData } from '@nativescript/core';
import type { TextView, TextViewPluginProperties } from '..';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';

// a template writes a boolean, a number or a color as a string (`floating="false"`, `counterMaxLength="12"`)
type TemplateValues<T> = { [K in keyof T]?: T[K] extends boolean | number | Color ? T[K] | string : T[K] };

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
