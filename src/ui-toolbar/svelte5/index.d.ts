// Types of the `<uitoolbar>` attributes for Svelte 5 (svelte-check), no runtime: `import type {} from '@nativescript-community/ui-toolbar/svelte5'`.
// The attributes are the `ToolbarProperties` of the plugin.
import type { EventData } from '@nativescript/core';
import type { ToolbarItemTapEventData, ToolbarProperties } from '..';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';

declare global {
    namespace svelteNative.JSX {
        interface UIToolbarAttributes extends ViewAttributes, Partial<ToolbarProperties> {
            'on:itemTap'?: (args: ToolbarItemTapEventData) => void;
            onitemTap?: (args: ToolbarItemTapEventData) => void;
            'on:navigationTap'?: (args: EventData) => void;
            onnavigationTap?: (args: EventData) => void;
        }
        interface IntrinsicElements {
            uitoolbar: UIToolbarAttributes;
        }
    }
}
