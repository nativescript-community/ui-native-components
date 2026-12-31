// The single entry of a Svelte 5 app, for @nativescript-community/svelte-native >= 5: `register()` and the JSX typings. The Svelte 4 binding is in ../svelte.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { ActionBarElement, PageElement, registerElement, registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import { NavigationButton } from '@nativescript/core';
import type { Color, EventData, PropertyChangeData } from '@nativescript/core';
import { AppBar, AppBarBottomView, AppBarItem, AppBarSearchField, AppPage, AppPageOverlay, AppPageSearchContent } from '../index';
import type { AppBarBottomItemTapEventData, AppBarItemProperties, AppBarProperties, AppBarSearchEventData, AppPageProperties } from '../index';

/** svelte-native `navigate` needs a PageElement: this one wraps an AppPage instead of the core Page */
class AppPageElement extends PageElement {
    constructor() {
        super();
        const page = new AppPage();
        (page as any).__SvelteNativeElement__ = this;
        (this as any)._nativeElement = page;
    }
}

/** same for the ActionBarElement (it handles `actionItems`) */
class AppBarElement extends ActionBarElement {
    constructor() {
        super();
        const bar = new AppBar();
        (bar as any).__SvelteNativeElement__ = this;
        (this as any)._nativeElement = bar;
    }
}

/** registers `<appPage>`, `<appBar>`, `<appBarItem>`, `<appBarSearchField>`, `<appBarBottomView>` and `<navigationButton>` (not registered by svelte-native: only its `<actionBar>` does) */
export function register() {
    registerElement('AppPage', () => new AppPageElement());
    registerElement('AppBar', () => new AppBarElement());
    registerNativeViewElement('AppPageSearchContent', () => AppPageSearchContent as any, 'searchContent');
    registerNativeViewElement('AppPageOverlay', () => AppPageOverlay as any, 'overlay');
    registerNativeViewElement('NavigationButton', () => NavigationButton, 'navigationButton');
    registerNativeViewElement('AppBarSearchField', () => AppBarSearchField as any, 'searchField');
    registerNativeViewElement('AppBarBottomView', () => AppBarBottomView as any, 'bottomView');
    registerNativeViewElement('AppBarItem', () => AppBarItem as any, 'actionItems');
}

// a template writes a boolean, a number or a color as a string (`translucent="true"`, `transitionDuration="200"`)
type TemplateValues<T> = { [K in keyof T]?: T[K] extends boolean | number | Color ? T[K] | string : T[K] };

// The attributes are the `AppBarProperties`, `AppBarItemProperties` and `AppPageProperties` of the plugin; only the events are added here.
declare global {
    namespace svelteNative.JSX {
        interface AppPageAttributes extends PageAttributes, TemplateValues<AppPageProperties> {}
        interface AppBarAttributes extends ActionBarAttributes, TemplateValues<AppBarProperties> {
            'on:searchChange'?: (args: AppBarSearchEventData) => void;
            onsearchChange?: (args: AppBarSearchEventData) => void;
            'on:searchSubmit'?: (args: AppBarSearchEventData) => void;
            onsearchSubmit?: (args: AppBarSearchEventData) => void;
            'on:searchCancel'?: (args: AppBarSearchEventData) => void;
            onsearchCancel?: (args: AppBarSearchEventData) => void;
            'on:searchExpandedChange'?: (args: PropertyChangeData) => void;
            onsearchExpandedChange?: (args: PropertyChangeData) => void;
            'on:titleTap'?: (args: EventData) => void;
            ontitleTap?: (args: EventData) => void;
            'on:bottomItemTap'?: (args: AppBarBottomItemTapEventData) => void;
            onbottomItemTap?: (args: AppBarBottomItemTapEventData) => void;
        }
        interface AppBarItemAttributes extends ActionItemAttributes, TemplateValues<AppBarItemProperties> {
            // the nested properties of the core `ActionItem` as an attribute: `<appBarItem android.position="popup" />` (the `android` / `ios` objects of the core typings cannot be written in a template)
            /** Android: where the action is shown, in the bar, in the bar if there is room, or in the overflow menu. Ignored on iOS */
            'android.position'?: 'actionBar' | 'actionBarIfRoom' | 'popup';
            /** iOS: the side of the navigation bar of the action. Ignored on Android */
            'ios.position'?: 'left' | 'right';
        }
        interface IntrinsicElements {
            appPage: AppPageAttributes;
            appBar: AppBarAttributes;
            appBarItem: AppBarItemAttributes;
            appBarSearchField: ContentViewAttributes;
            appBarBottomView: ContentViewAttributes;
            appPageSearchContent: GridLayoutAttributes;
            appPageOverlay: GridLayoutAttributes;
        }
    }
}

/** the attributes of the page, to type a tag registered under another name */
export type AppPageAttributes = svelteNative.JSX.AppPageAttributes;
/** the attributes of the app bar, to type a tag registered under another name */
export type AppBarAttributes = svelteNative.JSX.AppBarAttributes;
/** the attributes of an app bar action, to type a tag registered under another name */
export type AppBarItemAttributes = svelteNative.JSX.AppBarItemAttributes;
