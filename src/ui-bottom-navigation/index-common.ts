import { TabNavigationBaseProperties } from '@nativescript-community/ui-core-tabs/tab-navigation-base';
import { Color, EventData, View } from '@nativescript/core';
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

    /**
     * iOS: the height of the shadow of the tab bar, in dp. The shadow is a layer of the parent under the bar, cut by its capsule so that it does not show through the glass.
     * @platform ios
     */
    elevation: number;

    /**
     * iOS 26: the color under the glass of the tab bar, which otherwise shows what is behind it.
     * @platform ios
     */
    trackColor: Color;

    /**
     * iOS 26: the color of the lozenge under the glass of the chosen item (the system draws it grey and has no color for it).
     * @platform ios
     */
    indicatorColor: Color;

    /**
     * iOS: a view floating over the tab bar (a mini player). Its shadow, `floatingElevation` high, is drawn under the shadow of the bar: the shadow of the view itself would fall on the bar.
     * The view is not a child of the navigation.
     * @platform ios
     */
    floatingView: View;

    /**
     * iOS: the height of the shadow of `floatingView`, in dp.
     * @platform ios
     */
    floatingElevation: number;
}
