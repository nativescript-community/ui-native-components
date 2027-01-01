/**
 * App bar and page.
 * Android: Material `AppBarLayout` (lift on scroll, hide on scroll, M3 medium / large collapsing bar). iOS: the navigation bar (large title, blur, Liquid Glass buttons on iOS 26).
 * The bar reacts to the scrolling content (the collectionview, a scrollview...) of the page.
 * @module @nativescript-community/ui-appbar
 */

import { ActionBar, ActionItem, ContentView, GridLayout, Page, View } from '@nativescript/core';
import {
    AppBarBottomBarStyle,
    AppBarBottomItem,
    AppBarBottomItemTapEventData,
    AppBarFontWeight,
    AppBarItemProperties,
    AppBarMenu,
    AppBarProperties,
    AppBarRootNavigationButton,
    AppBarScrollBehavior,
    AppBarSearchEventData,
    AppBarSearchMode,
    AppBarSearchPlacement,
    AppBarSize,
    AppBarTitleAlignment,
    AppPageProperties
} from './index-common';
export {
    AppBarBottomBarStyle,
    AppBarBottomItem,
    AppBarBottomItemTapEventData,
    AppBarFontWeight,
    AppBarItemProperties,
    AppBarMenu,
    AppBarProperties,
    AppBarRootNavigationButton,
    AppBarScrollBehavior,
    AppBarSearchEventData,
    AppBarSearchMode,
    AppBarSearchPlacement,
    AppBarSize,
    AppBarTitleAlignment,
    AppPageProperties
};

/**
 * An ActionBar with scroll behaviors. Use it as the `actionBar` of an `AppPage` (Android needs the AppPage: it hosts the AppBarLayout).
 */
export interface AppBar extends AppBarProperties {}
export class AppBar extends ActionBar {
    /** the current text of the search (read only). Emptied when the search closes */
    readonly searchText: string;
    /**
     * true while the search is open (Android: the `collapsible` action, the full screen search of `bar` or the field of `inline` is expanded; iOS: the search controller is active), also with an empty text.
     * Read only: listen to `searchExpandedChange` (a `PropertyChangeData`) and close it with `closeSearch()`. `focusSearch()` opens it on iOS and Android `inline` only
     */
    readonly searchExpanded: boolean;
    /**
     * closes the search whatever the `searchMode` (Android `collapsible`, `bar` and `inline`, iOS search controller): the field collapses, its text is emptied and `searchCancel` is raised.
     * Returns true when there was an open search to close (use it in a back button handler)
     */
    closeSearch(): boolean;
    /** focuses the search field (keyboard shortcut, menu command). Returns true when the bar is searchable */
    focusSearch(): boolean;
    /** raised (`AppBarSearchEventData`) when the text of the search changes */
    static searchChangeEvent: string;
    /** raised (`AppBarSearchEventData`) when the search is submitted (keyboard search key) */
    static searchSubmitEvent: string;
    /** raised (`AppBarSearchEventData`) when the search is closed, by the user or by `closeSearch()` */
    static searchCancelEvent: string;
    /** raised (a `PropertyChangeData`) when `searchExpanded` changes */
    static searchExpandedChangeEvent: string;
    /** raised when a bottom item is tapped (`item`) */
    static bottomItemTapEvent: string;
    /** raised when the title or the subtitle is tapped. iOS: the system title is not tappable, a `small` bar (or the collapsed title of a `medium` / `large` one) is then drawn by the plugin (a custom title view): the expanded large title is not tappable */
    static titleTapEvent: string;
    /** @platform android the view holding the text field of an `inline` search, in place of the built-in `EditText`: an `AppBarSearchField` or directly a `TextField` (core or `@nativescript-community/ui-textfield`). The bar wires `searchChange`, `searchSubmit` and the clear button to it */
    searchField: View;
    /** @platform android the view shown in the `floating` bottom toolbar in place of the `bottomItems` buttons: an `AppBarBottomView` or any view */
    bottomView: View;
}

/**
 * An action of the bar: the core `ActionItem` plus a menu and the prominent style.
 */
export interface AppBarItem extends AppBarItemProperties {}
export class AppBarItem extends ActionItem {}

/**
 * A Page whose content scrolls with the app bar.
 * Android: the page content is in a `CoordinatorLayout` NESTED in the root of the regular Page, so libraries that replace the root (gesturehandler) keep working.
 * iOS: a regular Page.
 */
export interface AppPage extends AppPageProperties {}
export class AppPage extends Page {
    /** views anchored to the page (a FAB, a bottom bar...): Android: not part of the scrolling content, which is taller than the screen while the bar is expanded */
    overlay: View;
    /** Android `searchMode="bar"`: the content of the full screen search (suggestions, results). Ignored on iOS */
    searchContent: View;
}

/** @platform android holds the text field of the `inline` search, the `searchField` of an AppBar (`<appBarSearchField>`) */
export class AppBarSearchField extends ContentView {}

/** @platform android holds the content of the floating bottom toolbar, the `bottomView` of an AppBar (`<appBarBottomView>`) */
export class AppBarBottomView extends ContentView {}

/** the layout to use as the `searchContent` of an AppPage */
export class AppPageSearchContent extends GridLayout {}

/** the layout to use as the `overlay` of an AppPage */
export class AppPageOverlay extends GridLayout {}
