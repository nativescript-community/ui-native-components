// Types of the `<uifloatingactionbutton>` attributes for Svelte 5 (svelte-check), no runtime: `import type {} from '@nativescript-community/ui-floatingactionbutton/svelte5'`.
// The attributes are the `FloatingActionButtonProperties` of the plugin.
import type { FloatingActionButtonProperties } from '..';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';

declare global {
    namespace svelteNative.JSX {
        // `color` is the one of the core attributes: it accepts a string
        interface UIFloatingActionButtonAttributes extends ButtonAttributes, Partial<Omit<FloatingActionButtonProperties, 'color'>> {}
        interface IntrinsicElements {
            uifloatingactionbutton: UIFloatingActionButtonAttributes;
        }
    }
}
