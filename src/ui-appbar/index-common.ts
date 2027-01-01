import { ActionBar, ActionItem, Color, ContentView, EventData, FormattedString, GridLayout, ImageSource, ItemSpec, Property, View, ViewBase, isAndroid } from '@nativescript/core';
import { MenuItem, showMenu } from '@nativescript-community/ui-menu';

/** small: standard bar, medium / large: a title that collapses on scroll (M3 collapsing app bar on Android, large title on iOS) */
export type AppBarSize = 'small' | 'medium' | 'large';
/**
 * none: the bar stays,
 * lift: the bar gets an elevation / separator only when the content scrolls under it,
 * hide: the bar leaves the screen when scrolling down and comes back when scrolling up
 */
export type AppBarScrollBehavior = 'none' | 'lift' | 'hide';

function changed(target: AppBarBase) {
    target.onAppBarPropertyChanged();
}

export const sizeProperty = new Property<AppBarBase, AppBarSize>({ name: 'size', defaultValue: 'small', valueChanged: changed });
export const scrollBehaviorProperty = new Property<AppBarBase, AppBarScrollBehavior>({ name: 'scrollBehavior', defaultValue: 'none', valueChanged: changed });
/** iOS: `leading` aligns the inline title of a small bar to the left (navigation item style `browser`), `center` is the system default. Android: the title of a small bar is always at the start */
export type AppBarTitleAlignment = 'center' | 'leading';
/** iOS: where the navigation button is shown on the root page of a Frame, where the system has no back item: `auto` (default) on a presented Frame (a modal), `always`, `never`. Android: ignored, the navigation icon of the toolbar is always shown */
export type AppBarRootNavigationButton = 'auto' | 'always' | 'never';
export const rootNavigationButtonProperty = new Property<AppBarBase, AppBarRootNavigationButton>({ name: 'rootNavigationButton', defaultValue: 'auto', valueChanged: changed });
export const titleAlignmentProperty = new Property<AppBarBase, AppBarTitleAlignment>({ name: 'titleAlignment', defaultValue: 'center', valueChanged: changed });
/**
 * Duration in ms of the cross dissolve (iOS) / fade (Android) of the title, the subtitle and the buttons when their text, color or font change while the bar is shown.
 * 0 (default): the change is immediate
 */
export const transitionDurationProperty = new Property<AppBarBase, number>({ name: 'transitionDuration', defaultValue: 0, valueConverter: (v: any) => Number(v) || 0 });
/** the font of the title (the inline and the large / expanded one) and of the subtitle: they win over the css font of the bar */
export type AppBarFontWeight = '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | 'normal' | 'bold' | number;
const fontSizeConverter = (v: any) => (v === null || v === undefined || v === '' ? undefined : Number(v) || undefined);
export const titleFontFamilyProperty = new Property<AppBarBase, string>({ name: 'titleFontFamily', valueChanged: changed });
export const titleFontSizeProperty = new Property<AppBarBase, number>({ name: 'titleFontSize', valueConverter: fontSizeConverter, valueChanged: changed });
export const titleFontWeightProperty = new Property<AppBarBase, AppBarFontWeight>({ name: 'titleFontWeight', valueChanged: changed });
export const subtitleFontFamilyProperty = new Property<AppBarBase, string>({ name: 'subtitleFontFamily', valueChanged: changed });
export const subtitleFontSizeProperty = new Property<AppBarBase, number>({ name: 'subtitleFontSize', valueConverter: fontSizeConverter, valueChanged: changed });
export const subtitleFontWeightProperty = new Property<AppBarBase, AppBarFontWeight>({ name: 'subtitleFontWeight', valueChanged: changed });
/** Android: the number of lines of the expanded (large / medium) title, the bar grows with them. Default 1 */
export const titleMaxLinesProperty = new Property<AppBarBase, number>({
    name: 'titleMaxLines',
    defaultValue: 1,
    valueConverter: (v: any) => Math.max(1, Math.floor(Number(v)) || 1),
    valueChanged: changed
});
/** the expanded title shrinks until it fits in its lines */
export const titleAutoSizeProperty = new Property<AppBarBase, boolean>({
    name: 'titleAutoSize',
    defaultValue: false,
    valueConverter: (v: any) => v === true || v === 'true' || v === '',
    valueChanged: changed
});
export const titleMinFontSizeProperty = new Property<AppBarBase, number>({ name: 'titleMinFontSize', valueConverter: fontSizeConverter, valueChanged: changed });
export const subtitleProperty = new Property<AppBarBase, string>({ name: 'subtitle', valueChanged: changed });
export const formattedTitleProperty = new Property<AppBarBase, FormattedString | object>({ name: 'formattedTitle', valueChanged: changed });
export const translucentProperty = new Property<AppBarBase, boolean>({ name: 'translucent', defaultValue: false, valueConverter: (v: any) => v === true || v === 'true' || v === '', valueChanged: changed });
export const searchableProperty = new Property<AppBarBase, boolean>({ name: 'searchable', defaultValue: false, valueConverter: (v: any) => v === true || v === 'true' || v === '', valueChanged: changed });
export const searchHintProperty = new Property<AppBarBase, string>({ name: 'searchHint', valueChanged: changed });
export const scrollTargetProperty = new Property<AppBarBase, View>({ name: 'scrollTarget', valueChanged: changed });
export const scrollTargetIdProperty = new Property<AppBarBase, string>({ name: 'scrollTargetId', valueChanged: changed });

function itemChanged(target: AppBarItem) {
    (target.actionBar as AppBarBase)?.update?.();
}
export const badgeProperty = new Property<AppBarItem, string | number | boolean>({ name: 'badge', valueChanged: itemChanged });
/** the items of a menu, or a function returning them each time the menu opens: for items which are costly to compute or depend on data loaded then */
export type AppBarMenu = MenuItem[] | (() => MenuItem[] | Promise<MenuItem[]>);
export function hasMenu(menu?: AppBarMenu) {
    return typeof menu === 'function' || !!menu?.length;
}
export function resolveMenu(menu: AppBarMenu): Promise<MenuItem[]> {
    return Promise.resolve(typeof menu === 'function' ? menu() : menu);
}
export const menuProperty = new Property<AppBarItem, AppBarMenu>({ name: 'menu', valueChanged: itemChanged });
export const prominentProperty = new Property<AppBarItem, boolean>({ name: 'prominent', defaultValue: false, valueConverter: (v: any) => v === true || v === 'true' || v === '', valueChanged: itemChanged });
export const glassProperty = new Property<AppBarItem, boolean>({ name: 'glass', defaultValue: true, valueConverter: (v: any) => v !== false && v !== 'false', valueChanged: itemChanged });
export const isEnabledProperty = new Property<AppBarItem, boolean>({ name: 'isEnabled', defaultValue: true, valueConverter: (v: any) => v !== false && v !== 'false', valueChanged: itemChanged });

/**
 * The attributes of an `<appBarItem>` (on top of the core `ActionItem` ones): the JSX typings of the svelte bindings are built
 * from this interface, so a property is an element attribute when it is declared here. Merged into `AppBarItem` below.
 */
export interface AppBarItemProperties {
    /** items of a menu shown when the action is tapped (iOS: the native menu of the bar button, Android: popup menu), or a function returning them when it opens */
    menu: AppBarMenu;
    /** iOS 26: tinted Liquid Glass button */
    prominent: boolean;
    /** iOS 26: `false` removes the Liquid Glass capsule behind the item (a logo, a view with its own background)
     * @default true
     */
    glass: boolean;
    /** a badge on the action: a number, a text, or `true` for a dot (iOS 26 and Android) */
    badge: string | number | boolean;
    /** @platform ios hide the item while the large title of the bar is collapsed (its small title needs the room) */
    hideWhenTitleCollapsed: boolean;
    /** `false` greys the action out and ignores the taps. Can change at runtime
     * @default true
     */
    isEnabled: boolean;
}
export interface AppBarItem extends AppBarItemProperties {}

/**
 * An action of the bar. In addition to the core `ActionItem` (text, icon, `actionView`, `android.position`...):
 * - `menu`: items of a menu shown when the action is tapped (iOS: native menu of the bar button, Android: popup menu), or a function returning them when it opens
 * - `prominent`: iOS 26 tinted Liquid Glass button
 * - `glass`: `false` removes the Liquid Glass capsule the system draws behind the item on iOS 26 (a logo, a view which has its own background)
 * - `isEnabled`: `false` greys the action out and ignores the taps
 */
export class AppBarItem extends ActionItem {
    // a view inside the item is its `actionView`: <appBarItem><uibutton .../></appBarItem>
    _addChildFromBuilder(name: string, value: any) {
        if (value instanceof View) {
            this.actionView = value;
        } else {
            // @ts-ignore
            super._addChildFromBuilder?.(name, value);
        }
    }

    _raiseTap() {
        if (this.actionView) {
            // the core takes the touches of the action view (Android click listener, iOS tap recognizer) for the tap of the item: the view gets its own `tap` event
            this.actionView.notify({ eventName: 'tap', object: this.actionView });
        }
        if (isAndroid && hasMenu(this.menu) && this.actionBar) {
            const anchor = (this.actionBar as AppBarBase).getMenuAnchor();
            resolveMenu(this.menu).then((items) => showMenu({ anchor, items, placement: { horizontal: 'end', vertical: 'below' } }));
            return;
        }
        super._raiseTap();
    }
}
menuProperty.register(AppBarItem);
badgeProperty.register(AppBarItem);
prominentProperty.register(AppBarItem);
glassProperty.register(AppBarItem);
isEnabledProperty.register(AppBarItem);

export interface AppBarSearchEventData extends EventData {
    text: string;
}

/**
 * An action of the bottom bar (`bottomItems`): iOS a button of the bottom toolbar (Liquid Glass on iOS 26), Android an action of the Material `BottomAppBar`.
 */
export interface AppBarBottomItem {
    /** `sys://name` (SF Symbol, iOS), `res://name` or a file path, an ImageSource, or a FormattedString */
    icon?: string | ImageSource | FormattedString;
    text?: string;
    /** iOS: a flexible space between the buttons. Android: ignored (the actions are at the end of the bar) */
    spacer?: boolean;
    /** iOS 26: the search field of the bar, in the bottom toolbar (needs `searchable` and `searchPlacement="integrated"`). Android: ignored */
    search?: boolean;
    /** a badge on the action: a number, a text, or `true` for a dot */
    badge?: string | number | boolean;
    /** iOS 26: the tinted Liquid Glass button of the main action. Android: ignored */
    prominent?: boolean;
    /** items of a menu shown when the button is tapped (no `onTap`): iOS native menu, Android popup menu above the bar. A function returns them when the menu opens */
    menu?: AppBarMenu;
    /** the tint of the button (a destructive action in red, an accent...): its icon and text, on both platforms. Default: the color of the bar */
    color?: string | Color;
    /** `false` greys the button out and ignores the taps. Default: true */
    enabled?: boolean;
    /** called when the action is tapped */
    onTap?: (item: AppBarBottomItem) => void;
    [key: string]: any;
}

/** the event of a tap on a bottom item (`bottomItemTap`) */
export interface AppBarBottomItemTapEventData extends EventData {
    item: AppBarBottomItem;
}

/**
 * The attributes of an `<appPage>` (on top of the core `Page` ones): the JSX typings of the svelte bindings are built
 * from this interface. Merged into the `AppPage` of `index.d.ts`.
 */
export interface AppPageProperties {
    /** Android: the behavior used when the page `actionBar` is not an AppBar */
    scrollBehavior: AppBarScrollBehavior;
}

/**
 * collapsible: a search icon in the bar that expands (Android SearchView action).
 * bar: Android Material 3 `SearchBar` under the title that opens a full screen `SearchView`.
 * inline: Android Material 3 `SearchBar` that turns into an editable field in place: the search filters the current content, no full screen view.
 * iOS: always the `UISearchController`
 */
export type AppBarSearchMode = 'collapsible' | 'bar' | 'inline';
export const searchModeProperty = new Property<AppBarBase, AppBarSearchMode>({ name: 'searchMode', defaultValue: 'collapsible', valueChanged: changed });

/** iOS 26 placement of the search bar of the navigation bar: stacked (under the title, default), integrated (a field / button in the bar), integratedButton (always a button), integratedCentered (centered on iPad), automatic */
export type AppBarSearchPlacement = 'automatic' | 'stacked' | 'integrated' | 'integratedButton' | 'integratedCentered';
export const searchPlacementProperty = new Property<AppBarBase, AppBarSearchPlacement>({ name: 'searchPlacement', defaultValue: 'stacked', valueChanged: changed });

/** Android look of `bottomItems`: a Material 3 `floating` toolbar (default, a pill over the content) or a full width `bottomAppBar`. iOS: ignored (UIToolbar) */
export type AppBarBottomBarStyle = 'floating' | 'bottomAppBar';
export const bottomBarStyleProperty = new Property<AppBarBase, AppBarBottomBarStyle>({ name: 'bottomBarStyle', valueChanged: changed });

export const bottomBarBackgroundColorProperty = new Property<AppBarBase, string | Color>({ name: 'bottomBarBackgroundColor', valueChanged: changed });
export const bottomBarColorProperty = new Property<AppBarBase, string | Color>({ name: 'bottomBarColor', valueChanged: changed });

export const bottomItemsProperty = new Property<AppBarBase, AppBarBottomItem[]>({ name: 'bottomItems', valueChanged: changed });

/**
 * Android `searchMode="inline"`: holds the text field of the search in place of the built-in one, a core `TextField` or a `@nativescript-community/ui-textfield`: `<appBarSearchField><uitextfield /></appBarSearchField>`. Ignored on iOS.
 */
export class AppBarSearchField extends ContentView {}

/**
 * Android `bottomBarStyle="floating"`: holds the content of the floating toolbar in place of the `bottomItems` buttons: `<appBarBottomView><stacklayout orientation="horizontal">...</stacklayout></appBarBottomView>`. Ignored on iOS.
 */
export class AppBarBottomView extends ContentView {}

/**
 * The attributes of an `<appBar>` (on top of the core `ActionBar` ones): the JSX typings of the svelte bindings are built
 * from this interface, so a property is an element attribute when it is declared here. Merged into `AppBarBase` below.
 */
export interface AppBarProperties {
    /** small (default), or medium / large: a title that collapses when the content scrolls (M3 collapsing bar / iOS large title) */
    size: AppBarSize;
    /** none (default), `lift` (elevation / separator only when content scrolls under the bar) or `hide` (leaves the screen when scrolling down) */
    scrollBehavior: AppBarScrollBehavior;
    /** iOS 26 and Android */
    subtitle: string;
    /** duration in ms of the cross dissolve (iOS) / fade (Android) of the title, the subtitle and the buttons when their text, color or font change while the bar is shown. 0 (default): immediate */
    transitionDuration: number;
    /** the font of the title (inline and large / expanded): wins over the css font of the bar */
    titleFontFamily: string;
    titleFontSize: number;
    titleFontWeight: AppBarFontWeight;
    /** the number of lines of the large / medium title: the bar grows with them. Default 1. iOS 26: the lines after the first one are drawn below the large title, with its font */
    titleMaxLines: number;
    /** the large / medium title shrinks, down to `titleMinFontSize`, until it fits in `titleMaxLines`. Default false */
    titleAutoSize: boolean;
    /** the smallest size of an auto sized title. Default: the size of the collapsed title on Android, 17 on iOS */
    titleMinFontSize: number;
    /** the font of the subtitle */
    subtitleFontFamily: string;
    subtitleFontSize: number;
    subtitleFontWeight: AppBarFontWeight;
    /** spans, or a native rich text (`createNativeAttributedString`) used as is. Needs `@nativescript-community/text` for the full support */
    formattedTitle: FormattedString | object;
    /** the content goes under the bar: it is see through until the content scrolls (blur on iOS) */
    translucent: boolean;
    /** adds a search: iOS `UISearchController` under the title, Android a collapsible `SearchView` action */
    searchable: boolean;
    /** the placeholder of the search field */
    searchHint: string;
    /** Android search style: `collapsible` (default, a search icon in the bar), `bar` (Material 3 SearchBar under the title opening a full screen search, see `AppPage.searchContent`) or `inline` (the SearchBar turns into an editable field in place, your content is filtered from `searchChange`) */
    searchMode: AppBarSearchMode;
    /** iOS 26: where the search bar goes: `stacked` (under the title, default), `integrated` (a field / button in the bar), `integratedButton`, `integratedCentered`, `automatic`. Ignored before iOS 26 */
    searchPlacement: AppBarSearchPlacement;
    /** iOS: `leading` aligns the inline title of a small bar to the left. Android: ignored (always at the start) */
    titleAlignment: AppBarTitleAlignment;
    /** iOS: where the `navigationButton` is shown on the root page of a Frame (the system only shows a back item on a pushed page): `auto` (default) on a presented Frame (a modal), `always`, `never`. Android: ignored, the navigation icon is always shown */
    rootNavigationButton: AppBarRootNavigationButton;
    /** the scrolling view (collectionview, scrollview...) the bar follows. iOS: `setContentScrollView`. By default the first scrolling view found */
    scrollTarget: View;
    /** the `id` of the scrolling view the bar follows, used when `scrollTarget` is not set. Android: spares the search of the first scrolling view of the content, which is the default */
    scrollTargetId: string;
    /** actions of a bar at the bottom of the page: iOS the bottom toolbar (Liquid Glass on iOS 26), Android a Material `BottomAppBar` (`scrollBehavior="hide"` hides it on scroll too) */
    bottomItems: AppBarBottomItem[];
    /** Android: the look of the `bottomItems`, a Material 3 `floating` toolbar (default) or a full width `bottomAppBar` (badges are only shown by the bottomAppBar). iOS: ignored */
    bottomBarStyle: AppBarBottomBarStyle;
    /** Android: the color of the bottom bar container (floating toolbar or `BottomAppBar`), e.g. for a dark screen in a light theme.
     * @default the theme surface color
     */
    bottomBarBackgroundColor: string | Color;
    /** Android: the default color of the `bottomItems` (an item `color` wins).
     * @default the color of the bar
     */
    bottomBarColor: string | Color;
}
export interface AppBarBase extends AppBarProperties {}

export class AppBarBase extends ActionBar {
    static bottomItemTapEvent = 'bottomItemTap';
    /** raised when the title or the subtitle is tapped */
    static titleTapEvent = 'titleTap';

    /** raised when the text of the search changes */
    static searchChangeEvent = 'searchChange';
    /** raised when the search is submitted (keyboard search key) */
    static searchSubmitEvent = 'searchSubmit';
    /** raised when the search is closed / cancelled, also when `closeSearch()` closed it from code */
    static searchCancelEvent = 'searchCancel';
    /** raised (a `PropertyChangeData`) when `searchExpanded` changes */
    static searchExpandedChangeEvent = 'searchExpandedChange';
    /** the current text of the search (read only) */
    searchText = '';

    private _searchExpanded = false;
    /**
     * True while the search is open: the field is expanded (Android: the `collapsible` action, the full screen search of `bar`, the field of `inline`) or the search controller is active (iOS).
     * It is true with an empty text too. Read only, `searchExpandedChange` is raised when it changes.
     */
    get searchExpanded(): boolean {
        return this._searchExpanded;
    }
    /** @internal set by the platform code when the native search opens or closes */
    setSearchExpanded(value: boolean) {
        if (this._searchExpanded !== value) {
            this._searchExpanded = value;
            this.notifyPropertyChange('searchExpanded', value, !value);
        }
    }

    private _searchField: View;
    private _bottomView: View;

    /** Android `inline` search: the view holding the text field of the search (an `AppBarSearchField`, or directly a `TextField`), instead of the built-in `EditText` */
    get searchField(): View {
        return this._searchField;
    }
    set searchField(value: View) {
        this._searchField = this.swapHostedView(this._searchField, value);
        this.onAppBarPropertyChanged();
    }

    /** Android `floating` bottom toolbar: the view shown in the toolbar instead of the `bottomItems` buttons */
    get bottomView(): View {
        return this._bottomView;
    }
    set bottomView(value: View) {
        this._bottomView = this.swapHostedView(this._bottomView, value);
        this.onAppBarPropertyChanged();
    }

    // the native views of the hosted views are placed by the page, not by the bar
    private swapHostedView(current: View, value: View) {
        if (current !== value && isAndroid) {
            if (current) {
                this._removeView(current);
            }
            if (value) {
                this._addView(value);
            }
        }
        return value;
    }

    eachChildView(callback: (child: View) => boolean) {
        super.eachChildView(callback);
        [this._searchField, this._bottomView].forEach((view) => view && callback(view));
    }

    // the core ActionBar only lists the title view, the items and the navigation button: the hosted views are also set up and loaded with the bar
    eachChild(callback: (child: ViewBase) => boolean) {
        super.eachChild(callback);
        [this._searchField, this._bottomView].forEach((view) => view && callback(view));
    }

    _addChildFromBuilder(name: string, value: any) {
        if (value instanceof AppBarSearchField) {
            this.searchField = value;
        } else if (value instanceof AppBarBottomView) {
            this.bottomView = value;
        } else {
            // @ts-ignore
            super._addChildFromBuilder?.(name, value);
        }
    }

    /**
     * Closes the search whatever the `searchMode` (Android `collapsible`, `bar` and `inline`, the iOS search controller): the field collapses and its text is emptied.
     * `searchCancel` is raised, as when the user closes the search, and `searchExpanded` turns false.
     * Returns true when there was an open search to close (use it in a back button handler)
     */
    closeSearch(): boolean {
        return false;
    }

    /** focuses the search field (keyboard shortcut, menu command). Returns true when the bar is searchable */
    focusSearch(): boolean {
        return false;
    }

    /** the scrolling view the bar follows: `scrollTarget`, else the view of the page with the id `scrollTargetId` */
    getScrollTarget(): View {
        return this.scrollTarget ?? (this.scrollTargetId ? this.page?.getViewById(this.scrollTargetId) : null) ?? null;
    }

    onAppBarPropertyChanged() {
        this.update();
    }

    /** @internal the view the menu of an action opens under */
    getMenuAnchor(): View {
        return this;
    }
}
sizeProperty.register(AppBarBase);
scrollBehaviorProperty.register(AppBarBase);
subtitleProperty.register(AppBarBase);
transitionDurationProperty.register(AppBarBase);
titleFontFamilyProperty.register(AppBarBase);
titleFontSizeProperty.register(AppBarBase);
titleFontWeightProperty.register(AppBarBase);
titleMaxLinesProperty.register(AppBarBase);
titleAutoSizeProperty.register(AppBarBase);
titleMinFontSizeProperty.register(AppBarBase);
subtitleFontFamilyProperty.register(AppBarBase);
subtitleFontSizeProperty.register(AppBarBase);
subtitleFontWeightProperty.register(AppBarBase);
titleAlignmentProperty.register(AppBarBase);
rootNavigationButtonProperty.register(AppBarBase);
formattedTitleProperty.register(AppBarBase);
translucentProperty.register(AppBarBase);
scrollTargetProperty.register(AppBarBase);
scrollTargetIdProperty.register(AppBarBase);
searchableProperty.register(AppBarBase);
searchHintProperty.register(AppBarBase);
bottomItemsProperty.register(AppBarBase);
bottomBarStyleProperty.register(AppBarBase);
bottomBarBackgroundColorProperty.register(AppBarBase);
bottomBarColorProperty.register(AppBarBase);
searchModeProperty.register(AppBarBase);
searchPlacementProperty.register(AppBarBase);

/**
 * Layout for the views anchored to the page itself (a floating action button, a bottom bar...), not to the scrolling content: use it as the `overlay` of an AppPage.
 * Android: the content of an AppPage is taller than the screen while the bar is expanded (the content moves up when the bar collapses), so a view anchored to the bottom of the content would be off screen.
 */
export class AppPageOverlay extends GridLayout {
    constructor() {
        super();
        // explicit star row and column: the children are aligned in the whole page, also when the keyboard changes its size
        this.addRow(new ItemSpec(1, 'star'));
        this.addColumn(new ItemSpec(1, 'star'));
    }
}

/** raises the tap of a bottom item: the `onTap` of the item and the `bottomItemTap` event of the bar */
export function notifyBottomItemTap(bar: AppBarBase, item: AppBarBottomItem) {
    item.onTap?.(item);
    bar.notify({ eventName: AppBarBase.bottomItemTapEvent, object: bar, item } as any);
}

/**
 * Android `searchMode="bar"`: the content of the full screen search (suggestions, results): use it as the `searchContent` of an AppPage. Ignored on iOS.
 */
export class AppPageSearchContent extends GridLayout {}
