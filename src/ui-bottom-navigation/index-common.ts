import { TabNavigationBaseProperties } from '@nativescript-community/ui-core-tabs/tab-navigation-base';
import { EventData, View } from '@nativescript/core';
import { BottomAccessory } from './bottom-accessory';

/**
 * iOS 26: how the tab bar minimizes when the content is scrolled. `automatic` is the system choice.
 */
export type MinimizeBehavior = 'automatic' | 'never' | 'onScrollDown' | 'onScrollUp';

/**
 * The data of the `search` and `searchSubmit` events of a `BottomNavigation` with a search tab.
 */
export interface SearchEventData extends EventData {
    /** the text of the search field */
    text: string;
}

/**
 * The attributes of a `<uibottomnavigation>`: the JSX typings of the svelte bindings are built from this interface, so a
 * property is an element attribute when it is declared here. Merged into the `BottomNavigation` of iOS and of the typings.
 */
export interface BottomNavigationProperties extends TabNavigationBaseProperties {
    /**
     * iOS 26: how the tab bar minimizes when the content is scrolled (the content must scroll: a ScrollView, a ListView, a CollectionView...).
     * Ignored on Android.
     * @platform ios
     * @default 'automatic'
     */
    minimizeBehavior: MinimizeBehavior;

    /**
     * iOS 26: a view above the tab bar, inline with it when the bar is minimized. Ignored on Android and on older iOS versions.
     * @platform ios
     */
    accessory: BottomAccessory;

    /**
     * iOS 18+: a search tab at the end of the tab bar, with the search field integrated in the bar (a separate glass button on iOS 26).
     * It shows `searchContent`. Events: `search` (the text changed, `event.text`) and `searchSubmit`. Ignored on Android.
     * @platform ios
     * @default false
     */
    searchTab: boolean;

    /**
     * placeholder of the search field
     * @platform ios
     */
    searchHint: string;

    /**
     * the view shown by the search tab: the results
     * @platform ios
     */
    searchContent: View;

    /**
     * Allow custom positioning of the BottomNavigation within another view: it is then affected by the safe area.
     * @platform ios
     * @default false
     */
    iosCustomPositioning: boolean;
}
