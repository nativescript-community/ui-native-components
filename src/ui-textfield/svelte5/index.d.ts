// Types of the `<textfield>` and `<uitextfield>` attributes for Svelte 5 (svelte-check), no runtime: `import type {} from '@nativescript-community/ui-textfield/svelte5'`.
// The attributes are the `TextFieldPluginProperties` of the plugin; only what a template writes differently is here.
import type { Color, EventData } from '@nativescript/core';
import type { TextFieldPluginProperties } from '..';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';

// a template writes a boolean, a number or a color as a string (`floating="false"`, `counterMaxLength="12"`)
type TemplateValues<T> = { [K in keyof T]?: T[K] extends boolean | number | Color ? T[K] | string : T[K] };

declare global {
    namespace svelteNative.JSX {
        interface UITextFieldAttributes extends TextFieldAttributes, TemplateValues<TextFieldPluginProperties> {
            placeholder?: string;
            'on:returnPress'?: (args: EventData) => void;
            onreturnPress?: (args: EventData) => void;
            'on:focus'?: (args: EventData) => void;
            onfocus?: (args: EventData) => void;
            'on:blur'?: (args: EventData) => void;
            onblur?: (args: EventData) => void;
        }
        interface IntrinsicElements {
            textfield: UITextFieldAttributes;
            uitextfield: UITextFieldAttributes;
        }
    }
}
