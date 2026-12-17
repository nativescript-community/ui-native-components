// Types of the `<uicard>` attributes for Svelte 5 (svelte-check), no runtime: `import type {} from '@nativescript-community/ui-card/svelte5'`.
// The attributes are the `CardProperties` of the plugin.
import type { CardProperties } from '..';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';

declare global {
    namespace svelteNative.JSX {
        interface UICardAttributes extends ContentViewAttributes, Partial<CardProperties> {}
        interface IntrinsicElements {
            uicard: UICardAttributes;
        }
    }
}
