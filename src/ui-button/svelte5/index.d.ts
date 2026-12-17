// Types of the `<uibutton>` and `<mdbutton>` attributes for Svelte 5 (svelte-check), no runtime: `import type {} from '@nativescript-community/ui-button/svelte5'`.
// The attributes are the `ButtonProperties` of the plugin.
import type { ButtonProperties } from '..';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';

declare global {
    namespace svelteNative.JSX {
        interface UIButtonAttributes extends ButtonAttributes, Partial<ButtonProperties> {}
        interface IntrinsicElements {
            mdbutton: UIButtonAttributes;
            uibutton: UIButtonAttributes;
        }
    }
}
