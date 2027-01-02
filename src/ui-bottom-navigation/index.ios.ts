// Types
import { cssProperty, elevationProperty, indicatorColorProperty, trackColorProperty } from '@nativescript-community/ui-core';
import { BarStyle } from './bar-style.ios';
import { BottomAccessory } from './bottom-accessory';
import { BottomSearchContent } from './search-content';
import { BottomNavigationProperties, MinimizeBehavior } from './index-common';
import { TabContentItem } from '@nativescript-community/ui-core-tabs/tab-content-item';
import { TabNavigationBase, getIconSpecSize, itemsProperty, selectedIndexProperty, tabStripProperty } from '@nativescript-community/ui-core-tabs/tab-navigation-base';
import { TabsPosition } from '@nativescript-community/ui-core-tabs/tab-navigation/index-common';
import { TabStrip } from '@nativescript-community/ui-core-tabs/tab-strip';
import { TabStripItem } from '@nativescript-community/ui-core-tabs/tab-strip-item';
// Types
// Requires
import { CSSType, Color, CoreTypes, Device, Font, Frame, IOSHelper, ImageAsset, ImageSource, Property, Utils, View, ViewBase, booleanConverter } from '@nativescript/core';
import { getTransformedText } from '@nativescript/core/ui/text-base';
import { SDK_VERSION } from '@nativescript/core/utils';
export { TabContentItem, TabStrip, TabStripItem };

const maxTabsCount = 5;
const isPhone = Device.deviceType === 'Phone';
// Liquid Glass (iOS 26+) ignores unselectedItemTintColor and UITabBarAppearance item colors when rendering
// template images, so state colors have to be baked into AlwaysOriginal images.
const preTintIcons = SDK_VERSION >= 26;

@NativeClass
class MDTabBarControllerImpl extends UITabBarController {
    private _owner: WeakRef<BottomNavigation>;
    private _preventTraitCollectionChanges: boolean;

    public static initWithOwner(owner: WeakRef<BottomNavigation>): MDTabBarControllerImpl {
        const handler = MDTabBarControllerImpl.alloc().init() as MDTabBarControllerImpl;
        handler._owner = owner;
        handler._preventTraitCollectionChanges = false;

        return handler;
    }

    public viewDidLoad() {
        super.viewDidLoad();
        // the system tab bar style is used (Liquid Glass on iOS 26+): no forced background or size class
    }

    public viewWillAppear(animated: boolean): void {
        super.viewWillAppear(animated);
        const owner = this._owner.get();
        if (!owner) {
            return;
        }

        // Unify translucent and opaque bars layout
        this.extendedLayoutIncludesOpaqueBars = true;

        IOSHelper.updateAutoAdjustScrollInsets(this, owner);

        if (!owner.parent) {
            owner.callLoaded();
        }
    }

    public viewDidLayoutSubviews() {
        const owner = this._owner?.get();
        // first: once the controller is observed (KVO), the runtime sends `super.viewDidLayoutSubviews` to this override again, and the code after it never runs
        owner?.updateChildSafeArea();
        super.viewDidLayoutSubviews();
        owner?.updateBarStyle();
    }

    public viewDidDisappear(animated: boolean): void {
        super.viewDidDisappear(animated);

        const owner = this._owner?.get();
        if (owner && !owner.parent && owner.isLoaded && !this.presentedViewController) {
            owner.callUnloaded();
        }
    }

    public viewWillTransitionToSizeWithTransitionCoordinator(size: CGSize, coordinator: UIViewControllerTransitionCoordinator): void {
        super.viewWillTransitionToSizeWithTransitionCoordinator(size, coordinator);
        if (!this._owner?.get()) {
            return;
        }
        coordinator.animateAlongsideTransitionCompletion(() => {
            const owner = this._owner?.get();
            if (owner?.tabStrip?.items) {
                const tabStrip = owner.tabStrip;
                tabStrip.items.forEach((tabStripItem) => {
                    updateBackgroundPositions(tabStrip, tabStripItem);

                    const index = tabStripItem.index;
                    const tabBarItemController = owner.mItemControllers[index];
                    if (tabBarItemController) {
                        updateTitleAndIconPositions(tabStripItem, tabBarItemController.tabBarItem, tabBarItemController);
                    }
                });
            }
        }, null);
    }

    // Mind implementation for other controllers
    public traitCollectionDidChange(previousTraitCollection: UITraitCollection): void {
        super.traitCollectionDidChange(previousTraitCollection);
        if (this._preventTraitCollectionChanges) {
            return;
        }

        if (SDK_VERSION >= 13) {
            const owner = this._owner?.get();
            if (owner && this.traitCollection.hasDifferentColorAppearanceComparedToTraitCollection?.(previousTraitCollection)) {
                owner.notify({
                    eventName: IOSHelper.traitCollectionColorAppearanceChangedEvent,
                    object: owner
                });
            }
        }
    }
}

/**
 * Delegate of the search controller of the search tab
 */
@NativeClass
class SearchHandlerImpl extends NSObject {
    public static ObjCProtocols = [UISearchResultsUpdating, UISearchBarDelegate];
    private _owner: WeakRef<BottomNavigation>;
    public static initWithOwner(owner: WeakRef<BottomNavigation>) {
        const handler = SearchHandlerImpl.new() as SearchHandlerImpl;
        handler._owner = owner;
        return handler;
    }
    public updateSearchResultsForSearchController(searchController: UISearchController) {
        this._owner.get()?._onSearchText(searchController.searchBar.text);
    }
    public searchBarSearchButtonClicked(searchBar: UISearchBar) {
        this._owner.get()?._onSearchSubmit(searchBar.text);
    }
}

@NativeClass
class BNTabBarControllerDelegateImpl extends NSObject implements UITabBarControllerDelegate {
    public static ObjCProtocols = [UITabBarControllerDelegate];

    private _owner: WeakRef<BottomNavigation>;

    public static initWithOwner(owner: WeakRef<BottomNavigation>): BNTabBarControllerDelegateImpl {
        const delegate = BNTabBarControllerDelegateImpl.alloc().init() as BNTabBarControllerDelegateImpl;
        delegate._owner = owner;

        return delegate;
    }

    public tabBarControllerShouldSelectViewController(tabBarController: UITabBarController, viewController: UIViewController): boolean {
        // TODO
        // if (Trace.isEnabled()) {
        //     Trace.write("TabView.delegate.SHOULD_select(" + tabBarController + ", " + viewController + ");", Trace.categories.Debug);
        // }

        const owner = this._owner.get();
        if (owner) {
            // "< More" cannot be visible after clicking on the main tab bar buttons.
            const backToMoreWillBeVisible = false;
            owner._handleTwoNavigationBars(backToMoreWillBeVisible);

            if (owner.mItemControllers.length) {
                const position = owner.mItemControllers.indexOf(viewController);
                if (position > -1) {
                    const tabStrip = owner.tabStrip;
                    const tabStripItems = tabStrip && tabStrip.items;

                    if (tabStripItems && tabStripItems[position]) {
                        tabStripItems[position]._emit(TabStripItem.tapEvent);
                        tabStrip.notify({
                            eventName: TabStrip.itemTapEvent,
                            object: tabStrip,
                            index: position
                        });
                    }
                }
            }
        }

        if ((tabBarController as any).selectedViewController === viewController) {
            return false;
        }

        (tabBarController as any)._willSelectViewController = viewController;

        return true;
    }

    /**
     * tabs mode (search tab): the identifiers of the item tabs are `tab-<index>`, the search tab keeps the selected index
     */
    public tabBarControllerDidSelectTabPreviousTab(tabBarController: UITabBarController, tab: any, previousTab: any): void {
        const owner = this._owner.get();
        const identifier: string = tab?.identifier;
        if (owner && identifier && identifier.startsWith('tab-')) {
            const index = parseInt(identifier.slice(4), 10);
            const controller = owner.mItemControllers[index];
            if (controller) {
                owner._onViewControllerShown(controller);
            }
        }
    }

    public tabBarControllerDidSelectViewController(tabBarController: UITabBarController, viewController: UIViewController): void {
        // TODO
        // if (Trace.isEnabled()) {
        //     Trace.write("TabView.delegate.DID_select(" + tabBarController + ", " + viewController + ");", Trace.categories.Debug);
        // }

        const owner = this._owner.get();
        if (owner) {
            owner._onViewControllerShown(viewController);
        }

        (tabBarController as any)._willSelectViewController = undefined;
    }
}

/**
 * Mac Catalyst: the tabs are in the title bar, and UIKit does not call the delegate for a tab picked there while a page pushed over the tab bar controller covers it
 * (the controller still changes its selection): its `selectedIndex` is observed instead
 */
@NativeClass
class BNSelectionObserver extends NSObject {
    _owner: WeakRef<BottomNavigation>;
    public static initWithOwner(owner: WeakRef<BottomNavigation>): BNSelectionObserver {
        const observer = BNSelectionObserver.new() as BNSelectionObserver;
        observer._owner = owner;
        return observer;
    }
    observeValueForKeyPathOfObjectChangeContext(keyPath: string, object: any, change: NSDictionary<string, any>, context: any) {
        const owner = this._owner.get();
        if (owner && !owner.mReselecting && owner.selectedIndex !== owner.viewController.selectedIndex && owner.mItemControllers.length === owner.viewController.viewControllers?.count) {
            owner.selectedIndex = owner.viewController.selectedIndex;
        }
    }
}

@NativeClass
class BNNavigationControllerDelegateImpl extends NSObject implements UINavigationControllerDelegate {
    public static ObjCProtocols = [UINavigationControllerDelegate];

    private _owner: WeakRef<BottomNavigation>;

    public static initWithOwner(owner: WeakRef<BottomNavigation>): BNNavigationControllerDelegateImpl {
        const delegate = BNNavigationControllerDelegateImpl.alloc().init() as BNNavigationControllerDelegateImpl;
        delegate._owner = owner;

        return delegate;
    }

    navigationControllerWillShowViewControllerAnimated(navigationController: UINavigationController, viewController: UIViewController, animated: boolean): void {
        // TODO
        // if (Trace.isEnabled()) {
        //     Trace.write("TabView.moreNavigationController.WILL_show(" + navigationController + ", " + viewController + ", " + animated + ");", Trace.categories.Debug);
        // }

        const owner = this._owner.get();
        if (owner) {
            // If viewController is one of our tab item controllers, then "< More" will be visible shortly.
            // Otherwise viewController is the UIMoreListController which shows the list of all tabs beyond the 4th tab.
            const backToMoreWillBeVisible = owner.mItemControllers.indexOf(viewController) > -1;
            owner._handleTwoNavigationBars(backToMoreWillBeVisible);
        }
    }

    navigationControllerDidShowViewControllerAnimated(navigationController: UINavigationController, viewController: UIViewController, animated: boolean): void {
        // TODO
        // if (Trace.isEnabled()) {
        //     Trace.write("TabView.moreNavigationController.DID_show(" + navigationController + ", " + viewController + ", " + animated + ");", Trace.categories.Debug);
        // }
        // We don't need Edit button in More screen.
        navigationController.navigationBar.topItem.rightBarButtonItem = null;
        const owner = this._owner.get();
        if (owner) {
            owner._onViewControllerShown(viewController);
        }
    }
}

function updateBackgroundPositions(tabStrip: TabStrip, tabStripItem: TabStripItem) {
    let bgView = (tabStripItem as any).bgView;
    const index = tabStripItem.index;
    const width = tabStrip.nativeView.frame.size.width / tabStrip.items.length;
    const frame = CGRectMake(width * index, 0, width, tabStrip.nativeView.frame.size.width);
    if (!bgView) {
        bgView = UIView.alloc().initWithFrame(frame);
        tabStrip.nativeView.insertSubviewAtIndex(bgView, 0);
        (tabStripItem as any).bgView = bgView;
    } else {
        bgView.frame = frame;
    }

    const backgroundColor = tabStripItem.style.backgroundColor;
    if (backgroundColor) {
        bgView.backgroundColor = backgroundColor instanceof Color ? backgroundColor.ios : backgroundColor;
    } else {
        // always default to at least a solid white background as fallback
        // building with Xcode 13 causes bgView with no background to be fully transparent unless a css background-color is set - this allows original default behavior to work as it always did
        bgView.backgroundColor = null;
    }
}

function updateTitleAndIconPositions(tabStripItem: TabStripItem, tabBarItem: UITabBarItem, controller: UIViewController) {
    if (!tabStripItem || !tabBarItem) {
        return;
    }

    // For iOS <11 icon is *always* above the text.
    // For iOS 11 icon is above the text *only* on phones in portrait mode.
    const orientation = controller.interfaceOrientation;
    const isPortrait = orientation !== UIInterfaceOrientation.LandscapeLeft && orientation !== UIInterfaceOrientation.LandscapeRight;
    const isIconAboveTitle = SDK_VERSION < 11 || (isPhone && isPortrait);

    if (!tabStripItem.iconSource) {
        if (isIconAboveTitle) {
            tabBarItem.titlePositionAdjustment = {
                horizontal: 0,
                vertical: -20
            };
        } else {
            tabBarItem.titlePositionAdjustment = { horizontal: 0, vertical: 0 };
        }
    }

    if (!tabStripItem.title) {
        if (isIconAboveTitle) {
            tabBarItem.imageInsets = new UIEdgeInsets({
                top: 6,
                left: 0,
                bottom: -6,
                right: 0
            });
        } else {
            tabBarItem.imageInsets = new UIEdgeInsets({
                top: 0,
                left: 0,
                bottom: 0,
                right: 0
            });
        }
    }
}

export const iosCustomPositioningProperty = new Property<BottomNavigation, boolean>({
    name: 'iosCustomPositioning',
    defaultValue: false,

    valueConverter: booleanConverter
});

export { BottomAccessory, BottomSearchContent };

export { MinimizeBehavior };
const MINIMIZE_BEHAVIORS: { [key in MinimizeBehavior]: number } = { automatic: 0, never: 1, onScrollDown: 2, onScrollUp: 3 };

export const minimizeBehaviorProperty = new Property<BottomNavigation, MinimizeBehavior>({ name: 'minimizeBehavior', defaultValue: 'automatic' });
export const searchTabProperty = new Property<BottomNavigation, boolean>({ name: 'searchTab', defaultValue: false, valueConverter: booleanConverter });
export const searchHintProperty = new Property<BottomNavigation, string>({ name: 'searchHint', defaultValue: '' });
export const searchContentProperty = new Property<BottomNavigation, View>({
    name: 'searchContent',
    valueChanged: (target, oldValue, newValue) => {
        if (oldValue) {
            target._removeView(oldValue);
        }
        if (newValue) {
            target._addView(newValue);
        }
        target.updateSearchTab();
    }
});
export const accessoryProperty = new Property<BottomNavigation, BottomAccessory>({
    name: 'accessory',
    valueChanged: (target, oldValue, newValue) => {
        if (oldValue) {
            target._removeView(oldValue);
        }
        if (newValue) {
            target._addView(newValue);
        }
        target.updateAccessory();
    }
});

const numberConverter = (value: any) => (value === undefined || value === null ? undefined : Number(value));
export const floatingElevationProperty = new Property<BottomNavigation, number>({ name: 'floatingElevation', valueConverter: numberConverter });
export const floatingViewProperty = new Property<BottomNavigation, View>({
    name: 'floatingView',
    valueChanged: (target, oldValue, newValue) => {
        oldValue?.off(View.layoutChangedEvent, target.mBarStyleHandler);
        newValue?.on(View.layoutChangedEvent, target.mBarStyleHandler);
        target.updateBarStyle();
    }
});

export interface BottomNavigation extends BottomNavigationProperties {}

@CSSType('BottomNavigation')
export class BottomNavigation extends TabNavigationBase {
    @cssProperty elevation: number;
    @cssProperty trackColor: Color;
    @cssProperty indicatorColor: Color;
    private mSearchHandler: SearchHandlerImpl;
    private mSearchController: UISearchController;
    private mSearchTab: any;
    private mSearchViewController: UIViewController;
    /** the controllers of the items: `viewControllers` is null when the tab bar uses `tabs` (search tab) */
    mItemControllers: UIViewController[] = [];
    /** the UITab of each item controller: a controller can not be in two UITab */
    private mItemTabs = new Map<UIViewController, any>();

    tabsPosition = TabsPosition.Bottom;
    public viewController: MDTabBarControllerImpl;
    private mDelegate: BNTabBarControllerDelegateImpl;
    private mMoreNavigationControllerDelegate: BNNavigationControllerDelegateImpl;
    private mSelectionObserver: BNSelectionObserver;
    /** true while the selection is moved and put back by `updateChildSafeArea`: the observer must not take it for a choice of the person */
    mReselecting = false;
    private mIconsCache = {};
    private mSelectedItemColor: Color;
    private mUnSelectedItemColor: Color;
    private mBarStyle = new BarStyle();
    /** the floating view moves without the bar being laid out */
    mBarStyleHandler = () => this.updateBarStyle();

    constructor() {
        super();
        this.viewController = MDTabBarControllerImpl.initWithOwner(new WeakRef(this));
    }

    createNativeView() {
        return this.viewController.view;
    }

    initNativeView() {
        super.initNativeView();
        this.mDelegate = BNTabBarControllerDelegateImpl.initWithOwner(new WeakRef(this));
        this.mMoreNavigationControllerDelegate = BNNavigationControllerDelegateImpl.initWithOwner(new WeakRef(this));
        if (!this.tabStrip) {
            this.viewController.tabBar.hidden = true;
        }
        if (NSProcessInfo.processInfo.macCatalystApp) {
            this.mSelectionObserver = BNSelectionObserver.initWithOwner(new WeakRef(this));
            this.viewController.addObserverForKeyPathOptionsContext(this.mSelectionObserver, 'selectedIndex', NSKeyValueObservingOptions.New, null);
        }
    }

    disposeNativeView() {
        this.floatingView?.off(View.layoutChangedEvent, this.mBarStyleHandler);
        this.mBarStyle.clear();
        if (this.mSelectionObserver) {
            this.viewController.removeObserverForKeyPath(this.mSelectionObserver, 'selectedIndex');
            this.mSelectionObserver = null;
        }
        this.mDelegate = null;
        this.mMoreNavigationControllerDelegate = null;
        super.disposeNativeView();
    }
    public onLoaded() {
        super.onLoaded();
        this.setViewControllers(this.items);
        this.updateAccessory();
        this.updateSearchTab();
        const selectedIndex = this.selectedIndex;
        const selectedView = this.items && this.items[selectedIndex] && this.items[selectedIndex].content;
        if (selectedView instanceof Frame) {
            selectedView._pushInFrameStackRecursive();
        }

        this.viewController.delegate = this.mDelegate;
        this.onSelectedIndexChanged(selectedIndex, selectedIndex);
    }

    // the accessory is a child of the view, but it is not in the native tree of the controller
    public _addChildFromBuilder(name: string, value: any): void {
        if (value instanceof BottomAccessory) {
            this.accessory = value;
            return;
        }
        if (name === 'SearchContent' || (value && value.__searchContent)) {
            this.searchContent = value;
            return;
        }
        super._addChildFromBuilder(name, value);
    }
    // a view removed later (an accessory that is shown only while something plays) takes the accessory off the controller
    public _removeView(view: ViewBase): void {
        if (view === this.accessory) {
            this.accessory = undefined;
            return;
        }
        super._removeView(view);
    }
    public eachChild(callback: (child: ViewBase) => boolean) {
        super.eachChild(callback);
        if (this.accessory) {
            callback(this.accessory);
        }
        if (this.searchContent) {
            callback(this.searchContent);
        }
    }
    public eachChildView(callback: (child: View) => boolean) {
        super.eachChildView(callback);
        if (this.accessory) {
            callback(this.accessory);
        }
        if (this.searchContent) {
            callback(this.searchContent);
        }
    }
    public _addViewToNativeVisualTree(child: ViewBase, atIndex?: number): boolean {
        if (child === this.accessory || child === this.searchContent) {
            return true;
        }
        return super._addViewToNativeVisualTree(child, atIndex);
    }
    public _removeViewFromNativeVisualTree(child: ViewBase): void {
        if (child === this.accessory || child === this.searchContent) {
            return;
        }
        super._removeViewFromNativeVisualTree(child);
    }

    _onSearchText(text: string) {
        this.notify({ eventName: 'search', object: this, text: text || '' });
    }
    _onSearchSubmit(text: string) {
        this.notify({ eventName: 'searchSubmit', object: this, text: text || '' });
    }

    /**
     * iOS 18+: the UISearchTab at the end of the tab bar. The regular tabs stay view controllers, the search tab is added with the `tabs` API.
     */
    private stripItemsLoaded() {
        const items = this.tabStrip?.items;
        return !items || items.every((item) => item.isLoaded);
    }

    updateSearchTab() {
        const controller = this.viewController as any;
        const UISearchTab = (global as any).UISearchTab;
        if (!controller || !UISearchTab || !('tabs' in controller) || !this.isLoaded) {
            return;
        }
        // The tabs copy the title and the icons of the bar items. The property setters of the native init call us before the strip items are loaded
        // (empty bar items): the pass of `onLoaded` has them.
        if (this.searchTab && !this.stripItemsLoaded()) {
            return;
        }
        if (!this.searchTab) {
            if (this.mSearchTab) {
                controller.tabs = NSArray.arrayWithArray(this.getRegularTabs() as any);
                this.mSearchTab = null;
            }
            return;
        }
        if (this.mSearchTab) {
            this.updateSearchController();
            return;
        }
        // the content of the search tab: a view controller hosting `searchContent`
        const content = this.searchContent;
        let viewController: UIViewController;
        if (content) {
            viewController = IOSHelper.UILayoutViewController.initWithOwner(new WeakRef(content)) as UIViewController;
            viewController.view.addSubview(content.nativeViewProtected);
            content.viewController = viewController;
        } else {
            viewController = UIViewController.new();
        }
        this.mSearchViewController = viewController;
        this.mSearchHandler = this.mSearchHandler || SearchHandlerImpl.initWithOwner(new WeakRef(this));
        const searchController = UISearchController.alloc().initWithSearchResultsController(null);
        searchController.searchResultsUpdater = this.mSearchHandler;
        searchController.searchBar.delegate = this.mSearchHandler;
        // the results are in the content of the tab, not in a controller of the search controller
        searchController.obscuresBackgroundDuringPresentation = false;
        this.mSearchController = searchController;
        viewController.navigationItem.searchController = searchController;
        const searchTab = UISearchTab.alloc().initWithViewControllerProvider(() => {
            const navigation = UINavigationController.alloc().initWithRootViewController(viewController);
            return navigation;
        });
        searchTab.automaticallyActivatesSearch = true;
        this.mSearchTab = searchTab;
        this.updateSearchController();
        const before = this.getRegularTabs();
        // the tabs of the controllers are reused: detach the previous ones first
        if (this.viewController.tabs && (this.viewController.tabs as NSArray<any>).count) {
            (this.viewController as any).tabs = NSArray.array();
        }
        controller.tabs = NSArray.arrayWithArray([...before, searchTab] as any);
    }

    /**
     * `viewControllers` and `tabs` are exclusive: with a search tab every tab is a UITab wrapping the controller of the item
     */
    private getRegularTabs(): any[] {
        const UITab = (global as any).UITab;
        const tabs: any[] = [];
        for (let i = 0; i < this.mItemControllers.length; i++) {
            const controller = this.mItemControllers[i];
            // the tab bar item of the strip item: it has the title and the icons
            const item: UITabBarItem = (this.tabStrip?.items?.[i]?.nativeView as UITabBarItem) || controller.tabBarItem;
            let tab = this.mItemTabs.get(controller);
            if (!tab) {
                tab = UITab.alloc().initWithTitleImageIdentifierViewControllerProvider(item?.title || '', item?.image || null, `tab-${i}`, () => controller);
                this.mItemTabs.set(controller, tab);
            } else {
                // follows the tab bar item (title, icon, badge)
                tab.title = item?.title || '';
                tab.image = item?.image || null;
            }
            tab.badgeValue = item?.badgeValue || null;
            tabs.push(tab);
        }
        return tabs;
    }

    private updateSearchController() {
        if (this.mSearchController) {
            this.mSearchController.searchBar.placeholder = this.searchHint || null;
        }
    }

    /**
     * iOS 26: the UITabAccessory of the tab bar controller
     */
    updateAccessory() {
        const controller = this.viewController as any;
        const UITabAccessory = (global as any).UITabAccessory;
        if (!controller || !UITabAccessory || !('bottomAccessory' in controller)) {
            return;
        }
        const content = this.accessory?.nativeViewProtected;
        controller.bottomAccessory = content ? UITabAccessory.alloc().initWithContentView(content) : null;
    }

    [searchTabProperty.setNative](value: boolean) {
        this.updateSearchTab();
    }
    [searchHintProperty.setNative](value: string) {
        this.updateSearchController();
    }

    /**
     * Mac Catalyst: the tabs are in the title bar, which comes after the first layout. The selected tab is not given the inset of the bar until a tab is selected, so its content
     * stays under the bar. Selecting another tab and back gives it, without a change for the person (no tab is loaded, `selectedIndexChanged` is not sent).
     */
    updateChildSafeArea() {
        if (!NSProcessInfo.processInfo.macCatalystApp || this.mReselecting) {
            return;
        }
        const controller = this.viewController;
        const selectedView = controller.selectedViewController?.viewIfLoaded;
        const count = controller.viewControllers?.count ?? 0;
        if (!selectedView || count < 2 || selectedView.safeAreaInsets.top >= (controller.view.window?.safeAreaInsets.top ?? 0)) {
            return;
        }
        const index = controller.selectedIndex;
        this.mReselecting = true;
        try {
            controller.selectedIndex = (index + 1) % count;
            controller.selectedIndex = index;
        } finally {
            this.mReselecting = false;
        }
    }

    updateBarStyle() {
        const tabBar = this.viewController?.tabBar;
        if (!tabBar) {
            return;
        }
        this.mBarStyle.update(tabBar, {
            count: this.items?.length ?? 0,
            elevation: this.elevation,
            floatingElevation: this.floatingElevation,
            floatingView: this.floatingView?.nativeViewProtected,
            indicatorColor: this.indicatorColor,
            selectedIndex: this.selectedIndex,
            trackColor: this.trackColor
        });
    }

    [elevationProperty.setNative]() {
        this.updateBarStyle();
    }
    [trackColorProperty.setNative]() {
        this.updateBarStyle();
    }
    [indicatorColorProperty.setNative]() {
        this.updateBarStyle();
    }
    [floatingElevationProperty.setNative]() {
        this.updateBarStyle();
    }

    [minimizeBehaviorProperty.setNative](value: MinimizeBehavior) {
        const controller = this.viewController as any;
        if ('tabBarMinimizeBehavior' in controller) {
            controller.tabBarMinimizeBehavior = MINIMIZE_BEHAVIORS[value] ?? 0;
        }
    }

    public onUnloaded() {
        this.viewController.delegate = null;
        this.viewController.moreNavigationController.delegate = null;
        super.onUnloaded();
        this.items.forEach((item, i) => {
            item.unloadView(item.content);
        });
    }

    // @ts-ignore
    get ios(): UITabBarController {
        return this.viewController;
    }

    public layoutNativeView(left: number, top: number, right: number, bottom: number): void {
        if (this.iosCustomPositioning) {
            super.layoutNativeView(left, top, right, bottom);
            return;
        }
        // UIKit positions the controller view: it is the size of its superview. A Mac Catalyst window is created at the size of the screen and then resized, which the view does not follow by itself
        const native = this.nativeViewProtected;
        const parentBounds = native?.superview?.bounds;
        if (parentBounds && !CGSizeEqualToSize(native.frame.size, parentBounds.size)) {
            native.frame = parentBounds;
        }
    }

    public _setNativeViewFrame(nativeView: UIView, frame: CGRect) {
        if (this.iosCustomPositioning) {
            super._setNativeViewFrame(nativeView, frame);
        }
    }

    public onSelectedIndexChanged(oldIndex: number, newIndex: number): void {
        const items = this.items;
        if (!items) {
            return;
        }
        if (this.unloadOnTabChange) {
            const oldItem = items[oldIndex];
            if (oldItem) {
                oldItem.canBeLoaded = false;
                oldItem.unloadView(oldItem.content);
            }
        }

        const newItem = items[newIndex];
        if (newItem && this.isLoaded) {
            const selectedView = items[newIndex].content;
            if (selectedView instanceof Frame) {
                selectedView._pushInFrameStackRecursive();
            }

            newItem.canBeLoaded = true;
            newItem.loadView(newItem.content);
        }

        const tabStripItems = this.tabStrip && this.tabStrip.items;
        if (tabStripItems) {
            if (tabStripItems[newIndex]) {
                tabStripItems[newIndex]._emit(TabStripItem.selectEvent);
            }
            if (oldIndex !== newIndex && tabStripItems[oldIndex]) {
                tabStripItems[oldIndex]._emit(TabStripItem.unselectEvent);
            }
        }

        super.onSelectedIndexChanged(oldIndex, newIndex);
    }

    public getTabBarBackgroundColor(): UIColor {
        return this.viewController.tabBar.barTintColor;
    }

    public setTabBarBackgroundColor(value: UIColor | Color): void {
        this.viewController.tabBar.backgroundColor = this.viewController.tabBar.barTintColor = value instanceof Color ? value.ios : value;
        this.updateAllItemsColors();
    }

    public setTabBarItemTitle(tabStripItem: TabStripItem, value: string): void {
        tabStripItem.nativeView.title = value;
        this.syncSearchTabs();
    }

    /**
     * With a search tab, every tab is a UITab: they follow the title, the icons and the badge of the bar items
     */
    syncSearchTabs() {
        if (this.mSearchTab) {
            this.getRegularTabs();
        }
    }

    public setTabBarItemBackgroundColor(tabStripItem: TabStripItem, value: UIColor | Color): void {
        if (!this.tabStrip || !tabStripItem) {
            return;
        }

        updateBackgroundPositions(this.tabStrip, tabStripItem);
    }

    public setTabBarItemColor(tabStripItem: TabStripItem, value: UIColor | Color): void {
        this.setViewAttributes(tabStripItem.nativeView, tabStripItem.label);
    }

    private setItemColors(): void {
        if (this.mSelectedItemColor) {
            this.viewController.tabBar.selectedImageTintColor = this.mSelectedItemColor.ios;
        }
        if (this.mUnSelectedItemColor) {
            this.viewController.tabBar.unselectedItemTintColor = this.mUnSelectedItemColor.ios;
        }
    }

    private setIconColor(tabStripItem: TabStripItem, forceReload = false): void {
        if (forceReload || (!this.mUnSelectedItemColor && !this.mSelectedItemColor)) {
            if (preTintIcons && (this.mUnSelectedItemColor || this.mSelectedItemColor)) {
                this.setPreTintedIcons(tabStripItem);
                return;
            }
            // if selectedItemColor or unSelectedItemColor is set we don't respect the color from the style
            const tabStripColor = this.selectedIndex === tabStripItem.index ? this.mSelectedItemColor : this.mUnSelectedItemColor;

            const image = this.getIcon(tabStripItem, tabStripColor);

            tabStripItem.nativeView.image = image;
            tabStripItem.nativeView.selectedImage = image;
        }
    }

    private setPreTintedIcons(tabStripItem: TabStripItem): void {
        // selectedImage is always set: when nil, UIKit falls back to the (pre-tinted) unselected image
        tabStripItem.nativeView.image = this.getIcon(tabStripItem, this.mUnSelectedItemColor, true);
        tabStripItem.nativeView.selectedImage = this.getIcon(tabStripItem, this.mSelectedItemColor, true);
    }

    public setTabBarIconColor(tabStripItem: TabStripItem, value: UIColor | Color): void {
        this.setIconColor(tabStripItem);
        this.syncSearchTabs();
    }

    public setTabBarIconSource(tabStripItem: TabStripItem, value: UIColor | Color): void {
        this.updateItemColors(tabStripItem);
        this.syncSearchTabs();
    }

    public setTabBarItemFontInternal(tabStripItem: TabStripItem, value: Font): void {
        this.setViewAttributes(tabStripItem.nativeView, tabStripItem.label);
    }

    public setTabBarItemTextTransform(tabStripItem: TabStripItem, value: CoreTypes.TextTransformType): void {
        tabStripItem.nativeView.title = getTransformedText(tabStripItem.label.text, value);
    }

    public getTabBarHighlightColor(): UIColor {
        return this.viewController.tabBar.tintColor;
    }

    public setTabBarHighlightColor(value: UIColor | Color) {
        this.viewController.tabBar.tintColor = value instanceof Color ? value.ios : value;
    }

    public getTabBarSelectedItemColor(): Color {
        return this.mSelectedItemColor;
    }

    public setTabBarSelectedItemColor(value: Color) {
        this.mSelectedItemColor = value;
        this.updateAllItemsColors();
    }

    public getTabBarUnSelectedItemColor(): Color {
        return this.mUnSelectedItemColor;
    }

    public setTabBarUnSelectedItemColor(value: Color) {
        this.mUnSelectedItemColor = value;
        this.updateAllItemsColors();
    }

    public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
        const width = Utils.layout.getMeasureSpecSize(widthMeasureSpec);
        const widthMode = Utils.layout.getMeasureSpecMode(widthMeasureSpec);

        const height = Utils.layout.getMeasureSpecSize(heightMeasureSpec);
        const heightMode = Utils.layout.getMeasureSpecMode(heightMeasureSpec);

        const widthAndState = View.resolveSizeAndState(width, width, widthMode, 0);
        const heightAndState = View.resolveSizeAndState(height, height, heightMode, 0);

        this.setMeasuredDimension(widthAndState, heightAndState);
    }

    public _onViewControllerShown(viewController: UIViewController) {
        // This method could be called with the moreNavigationController or its list controller, so we have to check.
        // TODO
        // if (Trace.isEnabled()) {
        //     Trace.write("TabView._onViewControllerShown(" + viewController + ");", Trace.categories.Debug);
        // }
        const shownIndex = this.mItemControllers.indexOf(viewController);
        if (shownIndex > -1) {
            this.selectedIndex = shownIndex;
        } else {
            // TODO
            // if (Trace.isEnabled()) {
            //     Trace.write("TabView._onViewControllerShown: viewController is not one of our viewControllers", Trace.categories.Debug);
            // }
        }
    }

    private _actionBarHiddenByTabView: boolean;
    public _handleTwoNavigationBars(backToMoreWillBeVisible: boolean) {
        // TODO
        // if (Trace.isEnabled()) {
        //     Trace.write(`TabView._handleTwoNavigationBars(backToMoreWillBeVisible: ${backToMoreWillBeVisible})`, Trace.categories.Debug);
        // }

        // The "< Back" and "< More" navigation bars should not be visible simultaneously.
        const page = this.page || (this as any)._selectedView.page || (this as any)._selectedView.currentPage;
        if (!page || !page.frame) {
            return;
        }

        const actionBarVisible = page.frame._getNavBarVisible(page);

        if (backToMoreWillBeVisible && actionBarVisible) {
            page.frame.ios._disableNavBarAnimation = true;
            page.actionBarHidden = true;
            page.frame.ios._disableNavBarAnimation = false;
            this._actionBarHiddenByTabView = true;

            // TODO
            // if (Trace.isEnabled()) {
            //     Trace.write(`TabView hid action bar`, Trace.categories.Debug);
            // }
            return;
        }

        if (!backToMoreWillBeVisible && this._actionBarHiddenByTabView) {
            page.frame.ios._disableNavBarAnimation = true;
            page.actionBarHidden = false;
            page.frame.ios._disableNavBarAnimation = false;
            this._actionBarHiddenByTabView = undefined;

            // TODO
            // if (Trace.isEnabled()) {
            //     Trace.write(`TabView restored action bar`, Trace.categories.Debug);
            // }
            return;
        }
    }

    private getViewController(item: TabContentItem): UIViewController {
        let newController: UIViewController = item.content ? item.content.viewController : null;

        if (newController) {
            (item as any).setViewController(newController, newController.view);

            return newController;
        }

        if (item.content.ios instanceof UIViewController) {
            newController = item.content.ios;
            (item as any).setViewController(newController, newController.view);
        } else if (item.content.ios && item.content.ios.controller instanceof UIViewController) {
            newController = item.content.ios.controller;
            (item as any).setViewController(newController, newController.view);
        } else {
            newController = IOSHelper.UILayoutViewController.initWithOwner(new WeakRef(item.content)) as UIViewController;
            newController.view.addSubview(item.content.nativeViewProtected);
            item.content.viewController = newController;
            (item as any).setViewController(newController, item.content.nativeViewProtected);
        }

        return newController;
    }

    private setViewControllers(items: TabContentItem[]) {
        const length = items ? items.length : 0;
        if (length === 0) {
            this.viewController.viewControllers = null;

            return;
        }

        // Limit both tabContentItems and tabStripItems to 5 in order to prevent iOS 'more' button
        items = items.slice(0, maxTabsCount);

        const controllers = NSMutableArray.alloc<UIViewController>().initWithCapacity(length);

        if (this.tabStrip) {
            this.tabStrip.setNativeView(this.viewController.tabBar);
        }

        items.forEach((item, i) => {
            const controller = this.getViewController(item);

            if (this.tabStrip && this.tabStrip.items && this.tabStrip.items[i]) {
                const tabStripItem = this.tabStrip.items[i];
                const tabBarItem = this.createTabBarItem(tabStripItem, i);
                updateTitleAndIconPositions(tabStripItem, tabBarItem, controller);

                this.setViewAttributes(tabBarItem, tabStripItem.label);

                controller.tabBarItem = tabBarItem;
                tabStripItem.index = i;
                tabStripItem.setNativeView(tabBarItem);
            }

            controllers.addObject(controller);
        });

        this.setItemImages();

        this.mItemControllers = [];
        for (let i = 0; i < controllers.count; i++) {
            this.mItemControllers.push(controllers.objectAtIndex(i));
        }
        this.viewController.viewControllers = controllers;
        this.viewController.customizableViewControllers = null;

        // When we set this.viewController.viewControllers, someone is clearing the moreNavigationController.delegate, so we have to reassign it each time here.
        this.viewController.moreNavigationController.delegate = this.mMoreNavigationControllerDelegate;
        // `viewControllers` replaced the tabs: the search tab is added again
        this.mSearchTab = null;
        this.updateSearchTab();
    }

    private setItemImages() {
        if (this.mSelectedItemColor || this.mUnSelectedItemColor) {
            if (this.tabStrip && this.tabStrip.items) {
                this.tabStrip.items.forEach((item) => {
                    if (preTintIcons) {
                        if (item.nativeView) {
                            this.setPreTintedIcons(item);
                        }
                        return;
                    }
                    if (this.mUnSelectedItemColor && item.nativeView) {
                        item.nativeView.image = this.getIcon(item, this.mUnSelectedItemColor);
                        item.nativeView.tintColor = this.mUnSelectedItemColor;
                    }
                    if (this.mSelectedItemColor && item.nativeView) {
                        item.nativeView.selectedImage = this.getIcon(item, this.mSelectedItemColor);
                        item.nativeView.tintColor = this.mSelectedItemColor;
                    }
                });
            }
        }
    }

    public updateAllItemsColors() {
        this.setItemColors();
        if (this.tabStrip && this.tabStrip.items) {
            this.tabStrip.items.forEach((tabStripItem) => {
                this.updateItemColors(tabStripItem);
            });
        }
    }

    private updateItemColors(tabStripItem: TabStripItem): void {
        // the bar items (and the index of the strip items) only exist once `setViewControllers` ran, which sets their colors itself:
        // the tab strip css (selected-item-color...) can come first, and the NaN frame of a missing index throws on iOS 26
        if (!tabStripItem.nativeView) {
            return;
        }
        updateBackgroundPositions(this.tabStrip, tabStripItem);
        this.setIconColor(tabStripItem, true);
    }

    private createTabBarItem(item: TabStripItem, index: number): UITabBarItem {
        let image: UIImage;
        let title: string;

        if (item.isLoaded) {
            image = this.getIcon(item);
            title = item.label.text;

            const textTransform = item.label.style.textTransform;
            if (textTransform) {
                title = getTransformedText(title, textTransform);
            }
        }

        return UITabBarItem.alloc().initWithTitleImageTag(title, image, index);
    }

    private getIconRenderingMode(): UIImageRenderingMode {
        switch (this.tabStrip && this.tabStrip.iosIconRenderingMode) {
            case 'alwaysOriginal':
                return UIImageRenderingMode.AlwaysOriginal;
            case 'alwaysTemplate':
                return UIImageRenderingMode.AlwaysTemplate;
            case 'automatic':
            default:
                return UIImageRenderingMode.Automatic;
        }
    }

    private getIcon(tabStripItem: TabStripItem, color?: Color, tint = false): UIImage {
        // Image and Label children of TabStripItem
        // take priority over its `iconSource` and `title` properties
        const iconSource = tabStripItem.image && tabStripItem.image.src;
        if (!iconSource) {
            return null;
        }

        // only explicit colors are baked in, so an unset selected color keeps following the tab bar tintColor
        const tintColor = tint ? color : null;
        const target = tabStripItem.image;
        const font = target.style.fontInternal || Font.default;
        if (!color) {
            color = target.style.color;
        }
        const iconTag = [iconSource, font.fontStyle, font.fontWeight, font.fontSize, font.fontFamily, color, tintColor ? 'tinted' : ''].join(';');

        let isFontIcon = false;
        let image: UIImage = this.mIconsCache[iconTag];
        if (!image) {
            let is: ImageSource | ImageAsset;
            if (typeof iconSource === 'string') {
                if (Utils.isFontIconURI(iconSource)) {
                    isFontIcon = true;
                    const fontIconCode = iconSource.split('//')[1];
                    const target = tabStripItem.image ? tabStripItem.image : tabStripItem;
                    const font = target.style.fontInternal;
                    if (!color) {
                        color = target.style.color;
                    }
                    is = ImageSource.fromFontIconCodeSync(fontIconCode, font, color);
                } else {
                    is = ImageSource.fromFileOrResourceSync(iconSource);
                }
            } else {
                is = iconSource;
            }

            image = is?.ios;
            if (image) {
                image = is.ios;

                if (this.tabStrip && this.tabStrip.isIconSizeFixed) {
                    image = this.getFixedSizeIcon(image);
                }

                let renderingMode: UIImageRenderingMode = UIImageRenderingMode.AlwaysOriginal;
                if (!isFontIcon) {
                    renderingMode = this.getIconRenderingMode();
                }
                let originalRenderedImage = image.imageWithRenderingMode(renderingMode);
                if (tintColor && renderingMode !== UIImageRenderingMode.AlwaysOriginal) {
                    originalRenderedImage = image.imageWithTintColorRenderingMode(tintColor.ios, UIImageRenderingMode.AlwaysOriginal);
                }
                this.mIconsCache[iconTag] = originalRenderedImage;
                image = originalRenderedImage;
            } else {
                // TODO
                // traceMissingIcon(iconSource);
            }
        }

        return image;
    }

    private getFixedSizeIcon(image: UIImage): UIImage {
        const inWidth = image.size.width;
        const inHeight = image.size.height;

        const iconSpecSize = getIconSpecSize({
            width: inWidth,
            height: inHeight
        });

        const widthPts = iconSpecSize.width;
        const heightPts = iconSpecSize.height;

        UIGraphicsBeginImageContextWithOptions({ width: widthPts, height: heightPts }, false, Utils.layout.getDisplayDensity());
        image.drawInRect(CGRectMake(0, 0, widthPts, heightPts));
        const resultImage = UIGraphicsGetImageFromCurrentImageContext();
        UIGraphicsEndImageContext();

        return resultImage;
    }

    // private _updateIOSTabBarColorsAndFonts(): void {
    //     if (!this.tabStrip || !this.tabStrip.items || !this.tabStrip.items.length) {
    //         return;
    //     }

    //     const tabBar = <UITabBar>this.ios.tabBar;
    //     const states = getTitleAttributesForStates(this);
    //     for (let i = 0; i < tabBar.items.count; i++) {
    //         applyStatesToItem(tabBar.items[i], states);
    //     }
    // }

    // TODO: Move this to TabStripItem
    // [fontInternalProperty.getDefault](): Font {
    //     return null;
    // }
    // [fontInternalProperty.setNative](value: Font) {
    //     this._updateIOSTabBarColorsAndFonts();
    // }

    [selectedIndexProperty.setNative](value: number): void {
        // TODO
        // if (Trace.isEnabled()) {
        //     Trace.write("TabView._onSelectedIndexPropertyChangedSetNativeValue(" + value + ")", Trace.categories.Debug);
        // }
        if (value > -1) {
            (this.viewController as any)._willSelectViewController = this.mItemControllers[value];
            if (this.mSearchTab && this.viewController.viewControllers == null) {
                // tabs mode: the tabs have the identifiers `tab-<index>`
                const tab = (this.viewController as any).tabForIdentifier(`tab-${value}`);
                if (tab) {
                    (this.viewController as any).selectedTab = tab;
                }
            } else {
                this.viewController.selectedIndex = value;
            }
            this.updateBarStyle();
        }
    }

    [itemsProperty.getDefault](): TabContentItem[] {
        return null;
    }
    [itemsProperty.setNative](value: TabContentItem[]): void {
        if (value) {
            value.forEach((item: TabContentItem, i) => {
                (item as any).index = i;
            });
        }

        this.setViewControllers(value);
        selectedIndexProperty.coerce(this);
    }

    [tabStripProperty.getDefault](): TabStrip {
        return null;
    }

    [tabStripProperty.setNative](value: TabStrip): void {
        this.setViewControllers(this.items);
        selectedIndexProperty.coerce(this);
    }

    private setViewAttributes(item: UITabBarItem, view: View): any {
        if (!view) {
            return null;
        }

        const defaultTabItemFontSize = 10;
        const tabItemFontSize = view.style.fontSize || defaultTabItemFontSize;
        const font: UIFont = (view.style.fontInternal || Font.default).getUIFont(UIFont.systemFontOfSize(tabItemFontSize));
        const tabItemTextColor = view.style.color;
        const textColor = tabItemTextColor instanceof Color ? tabItemTextColor.ios : null;
        const attributes: any = { [NSFontAttributeName]: font };

        // if selectedItemColor or unSelectedItemColor is set we don't respect the color from the style
        if (!this.mSelectedItemColor && !this.mUnSelectedItemColor) {
            if (textColor) {
                attributes[UITextAttributeTextColor] = textColor;
                attributes[NSForegroundColorAttributeName] = textColor;
            }
        } else {
            this.viewController.tabBar.unselectedItemTintColor = this.mUnSelectedItemColor && this.mUnSelectedItemColor.ios;
            this.viewController.tabBar.selectedImageTintColor = this.mSelectedItemColor && this.mSelectedItemColor.ios;
        }

        item.setTitleTextAttributesForState(attributes, UIControlState.Selected);
        item.setTitleTextAttributesForState(attributes, UIControlState.Normal);

        // there's a bug when setting the item color on ios 13 if there's no background set to the tabstrip
        // https://books.google.bg/books?id=99_BDwAAQBAJ&q=tabBar.unselectedItemTintColor
        // to fix the above issue we are applying the selected fix only for the case, when there is no background set
        // in that case we have the following known issue:
        // // we will set the color to all unselected items, so you won't be able to set different colors for the different not selected items
        if (!this.viewController.tabBar.barTintColor && attributes[UITextAttributeTextColor] && SDK_VERSION > 9) {
            this.viewController.tabBar.unselectedItemTintColor = attributes[UITextAttributeTextColor];
        }
    }
}
iosCustomPositioningProperty.register(BottomNavigation);
minimizeBehaviorProperty.register(BottomNavigation);
accessoryProperty.register(BottomNavigation);
searchTabProperty.register(BottomNavigation);
searchHintProperty.register(BottomNavigation);
searchContentProperty.register(BottomNavigation);
floatingViewProperty.register(BottomNavigation);
floatingElevationProperty.register(BottomNavigation);
