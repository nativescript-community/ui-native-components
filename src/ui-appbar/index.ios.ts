import { Color, GridLayout, ItemSpec, Page, Utils, View } from '@nativescript/core';
import { colorProperty } from '@nativescript/core/ui/styling/style-properties';
import { Font } from '@nativescript/core/ui/styling/font';
import { createNativeFormattedText } from '@nativescript-community/ui-core/formatted-text';
import { createNativeMenu, getNativeIcon } from '@nativescript-community/ui-menu';
import {
    AppBarBase,
    AppBarBottomItem,
    AppBarBottomView,
    AppBarFontWeight,
    AppBarItem,
    AppBarMenu,
    AppBarScrollBehavior,
    AppBarSearchField,
    AppBarSearchMode,
    AppBarSearchPlacement,
    AppBarSize,
    AppPageSearchContent,
    hasMenu,
    notifyBottomItemTap,
    resolveMenu
} from './index-common';
export { AppBarBottomItem, AppBarBottomView, AppBarItem, AppBarScrollBehavior, AppBarSearchField, AppBarSearchMode, AppBarSearchPlacement, AppBarSize, AppPageSearchContent };

/** a function menu is computed each time the menu opens: the system shows it once the items are given */
function createBarMenu(menu: AppBarMenu): UIMenu {
    if (typeof menu !== 'function') {
        return createNativeMenu(menu);
    }
    const provider = (completion: (elements: NSArray<UIMenuElement>) => void) => {
        resolveMenu(menu).then(
            (items) => completion(createNativeMenu(items).children),
            (error) => {
                console.error(error);
                completion(NSArray.new());
            }
        );
    };
    return UIMenu.menuWithChildren([UIDeferredMenuElement.elementWithUncachedProvider(provider)]);
}

/** the leading and trailing margins of the large title of a navigation bar */
const LARGE_TITLE_MARGINS = 44;

/** the font of a title: the system font where the family is not set, the default size where the size is not set */
function createFont(family: string, size: number, weight: AppBarFontWeight, defaultSize: number) {
    return new Font(family, size, undefined, weight as any).getUIFont(UIFont.systemFontOfSize(defaultSize));
}

/** the lines of a text wrapped on its words, as a label does: a word wider than a line is split */
function wrapLines(text: string, font: UIFont, width: number): string[] {
    const attributes = NSDictionary.dictionaryWithObjectForKey(font, NSFontAttributeName);
    const measure = (value: string) => NSString.stringWithString(value).sizeWithAttributes(attributes).width;
    const lines: string[] = [];
    let current = '';
    for (const word of text.split(' ')) {
        const candidate = current ? current + ' ' + word : word;
        if (measure(candidate) <= width) {
            current = candidate;
            continue;
        }
        if (current) {
            lines.push(current);
        }
        let rest = word;
        while (measure(rest) > width && rest.length > 1) {
            let length = rest.length - 1;
            while (length > 1 && measure(rest.slice(0, length)) > width) {
                length--;
            }
            lines.push(rest.slice(0, length));
            rest = rest.slice(length);
        }
        current = rest;
    }
    lines.push(current);
    return lines;
}

function findScrollView(view: View): UIScrollView {
    const native = view?.nativeViewProtected;
    if (!native) {
        return null;
    }
    if (native instanceof UIScrollView) {
        return native;
    }
    return native.scrollView instanceof UIScrollView ? native.scrollView : null;
}

const toolbarDefaults = new WeakMap<UIToolbar, { standard: UIToolbarAppearance; edge: UIToolbarAppearance }>();

@NativeClass
class BottomItemHandler extends NSObject {
    static ObjCExposedMethods = {
        tap: { returns: interop.types.void, params: [interop.types.id] }
    };
    owner: WeakRef<AppBar>;
    item: AppBarBottomItem;
    static initWithOwnerItem(owner: AppBar, item: AppBarBottomItem) {
        const handler = BottomItemHandler.new() as BottomItemHandler;
        handler.owner = new WeakRef(owner);
        handler.item = item;
        return handler;
    }
    tap(sender: any) {
        const bar = this.owner?.deref();
        if (bar) {
            notifyBottomItemTap(bar, this.item);
        }
    }
}

@NativeClass
class TitleTapHandler extends NSObject {
    static ObjCExposedMethods = {
        tap: { returns: interop.types.void, params: [interop.types.id] }
    };
    owner: WeakRef<AppBar>;
    static initWithOwner(owner: AppBar) {
        const handler = TitleTapHandler.new() as TitleTapHandler;
        handler.owner = new WeakRef(owner);
        return handler;
    }
    tap(sender: any) {
        const bar = this.owner?.deref();
        bar?.notify({ eventName: AppBarBase.titleTapEvent, object: bar });
    }
}

declare const UIBarButtonItemBadge: any;

/** iOS 26: the badge of a bar button item (a count, a text, or a dot) */
function applyBadge(barButtonItem: UIBarButtonItem, badge: string | number | boolean) {
    if (typeof UIBarButtonItemBadge === 'undefined' || !('badge' in barButtonItem)) {
        return;
    }
    const value = badge as any;
    if (value === undefined || value === null || value === false || value === '') {
        (barButtonItem as any).badge = null;
    } else if (value === true) {
        (barButtonItem as any).badge = UIBarButtonItemBadge.indicatorBadge();
    } else if (typeof value === 'number') {
        (barButtonItem as any).badge = UIBarButtonItemBadge.badgeWithCount(value);
    } else {
        (barButtonItem as any).badge = UIBarButtonItemBadge.badgeWithString(String(value));
    }
}

const SEARCH_PLACEMENTS = { automatic: 0, integrated: 1, stacked: 2, integratedCentered: 3, integratedButton: 4 };

/** a view which lets the touches go through its empty areas */
@NativeClass
class PassthroughView extends UIView {
    // @ts-ignore
    hitTestWithEvent(point: CGPoint, event: any): UIView {
        const hit = super.hitTestWithEvent(point, event) as any;
        return hit === (this as any) ? null : hit;
    }
}

/**
 * Layout for the views anchored to the page (a floating action button, a bottom bar...): use it as the `overlay` of an AppPage.
 * Its empty areas let the touches go through to the content.
 */
export class AppPageOverlay extends GridLayout {
    constructor() {
        super();
        this.addRow(new ItemSpec(1, 'star'));
        this.addColumn(new ItemSpec(1, 'star'));
    }
    createNativeView() {
        return PassthroughView.new();
    }
}

@NativeClass
class SearchDelegate extends NSObject implements UISearchResultsUpdating, UISearchBarDelegate, UISearchControllerDelegate {
    static ObjCProtocols = [UISearchResultsUpdating, UISearchBarDelegate, UISearchControllerDelegate];
    owner: WeakRef<AppBar>;
    static initWithOwner(owner: AppBar) {
        const delegate = SearchDelegate.new() as SearchDelegate;
        delegate.owner = new WeakRef(owner);
        return delegate;
    }
    updateSearchResultsForSearchController(searchController: UISearchController) {
        const bar = this.owner?.deref();
        const text = searchController.searchBar.text ?? '';
        if (bar && bar.searchText !== text) {
            bar.searchText = text;
            bar.notify({ eventName: AppBar.searchChangeEvent, object: bar, text });
        }
    }
    searchBarSearchButtonClicked(searchBar: UISearchBar) {
        const bar = this.owner?.deref();
        bar?.notify({ eventName: AppBar.searchSubmitEvent, object: bar, text: searchBar.text ?? '' });
    }
    willPresentSearchController(searchController: UISearchController) {
        this.owner?.deref()?.setSearchExpanded(true);
    }
    didDismissSearchController(searchController: UISearchController) {
        this.owner?.deref()?.setSearchExpanded(false);
    }
    searchBarCancelButtonClicked(searchBar: UISearchBar) {
        const bar = this.owner?.deref();
        if (bar) {
            bar.searchText = '';
            bar.notify({ eventName: AppBar.searchCancelEvent, object: bar, text: '' });
        }
    }
}

/**
 * iOS: the page `navigationItem` of the navigation controller bar.
 * - `size` medium / large: large title that collapses with the scroll (limit: on a pushed page the inline title is not shown once collapsed, UIKit `Always` mode)
 * - `scrollBehavior`: `lift` separator / shadow only when content scrolls under the bar, `hide` hides the bar when swiping (hidesBarsOnSwipe)
 * - `translucent`: blur when content scrolls under the bar, see through at the top
 * - `scrollTarget` / `scrollTargetId`: the scroll view the bar follows (setContentScrollView), by default UIKit finds the first one
 * - `subtitle` and `formattedTitle` (spans): iOS 26 (`subtitle`, `attributedTitle`)
 * iOS 26 gives the bar buttons the Liquid Glass look.
 */
export class AppBar extends AppBarBase {
    private _scrollTargetLoadedHandler: () => void;
    private _hadFormattedTitle = false;
    private _hadTapTitle = false;
    private _titleTapHandler: TitleTapHandler;
    private _searchController: UISearchController;
    private _searchDelegate: SearchDelegate;

    /** what is drawn by the bar: when it changes while the bar is shown, the change cross dissolves */
    private _appearanceKey: string;
    private getAppearanceKey() {
        return JSON.stringify([
            String(this.color),
            this.title,
            this.subtitle,
            this.titleFontFamily,
            this.titleFontSize,
            this.titleFontWeight,
            this.subtitleFontFamily,
            this.subtitleFontSize,
            this.subtitleFontWeight
        ]);
    }
    private applyWithTransition(apply: () => void, force = false) {
        const navigationBar = (this as any).navBar as UINavigationBar;
        const key = this.getAppearanceKey();
        const changed = force || (this._appearanceKey !== undefined && this._appearanceKey !== key);
        this._appearanceKey = key;
        if (changed && this.transitionDuration > 0 && navigationBar?.window) {
            UIView.transitionWithViewDurationOptionsAnimationsCompletion(
                navigationBar,
                this.transitionDuration / 1000,
                UIViewAnimationOptions.TransitionCrossDissolve | UIViewAnimationOptions.AllowUserInteraction,
                apply,
                null
            );
        } else {
            apply();
        }
    }

    update() {
        this.applyCollapsedItems();
        this.applyWithTransition(() => {
            super.update();
            this.showRootNavigationButton();
            this.applyAppBar();
        });
    }

    /**
     * the system only shows the back item of a pushed page: the navigation button of the root page of a Frame is its first left item,
     * by default on a presented Frame (a modal) only, see `rootNavigationButton`
     */
    private showRootNavigationButton() {
        const button = this.navigationButton;
        const viewController = this.page?.ios as UIViewController;
        const navigationItem = viewController?.navigationItem;
        const navController = viewController?.navigationController;
        if (!button || button.visibility !== 'visible' || !navigationItem || !navController || navController.viewControllers.indexOfObject(viewController) !== 0) {
            return;
        }
        const mode = this.rootNavigationButton || 'auto';
        if (mode === 'never' || (mode === 'auto' && !navController.presentingViewController)) {
            return;
        }
        const barButtonItem = this.createBarButtonItem(button as unknown as AppBarItem);
        if (!barButtonItem) {
            return;
        }
        const items = NSMutableArray.new<UIBarButtonItem>();
        items.addObject(barButtonItem);
        const leftItems = navigationItem.leftBarButtonItems;
        for (let index = 0; leftItems && index < leftItems.count; index++) {
            items.addObject(leftItems.objectAtIndex(index));
        }
        navigationItem.setLeftBarButtonItemsAnimated(items, false);
    }

    // @ts-ignore
    _onTitlePropertyChanged() {
        // @ts-ignore
        super._onTitlePropertyChanged();
        // the core only sets the text: the size of an auto sized large title follows it
        if (this.titleAutoSize || this.titleMaxLines > 1) {
            this.applyAppBar();
        }
    }

    // @ts-ignore
    [colorProperty.setNative](color: Color) {
        this.applyWithTransition(() => {
            // @ts-ignore
            super[colorProperty.setNative](color);
            // the title colors of the page are in its own appearance, not only in the one of the navigation bar
            this.applyAppBar();
        }, true);
    }

    focusSearch() {
        if (!this._searchController) {
            return false;
        }
        this._searchController.searchBar.becomeFirstResponder();
        return true;
    }

    closeSearch() {
        const controller = this._searchController;
        if (!controller || !this.searchable) {
            return false;
        }
        const searchBar = controller.searchBar;
        const wasOpen = controller.active || this.searchExpanded || !!searchBar.text || !!this.searchText;
        if (!wasOpen) {
            return false;
        }
        // the system raises neither the cancel button callback nor the text change for a change made from code: the events are raised here
        searchBar.text = '';
        controller.active = false;
        this.searchText = '';
        this.setSearchExpanded(false);
        this.notify({ eventName: AppBar.searchCancelEvent, object: this, text: '' });
        return true;
    }

    createBarButtonItem(item: AppBarItem): UIBarButtonItem {
        let barButtonItem: UIBarButtonItem;
        if (item instanceof AppBarItem && hasMenu(item.menu) && !item.actionView) {
            // the bar button shows a native menu when tapped
            const menu = createBarMenu(item.menu);
            const image = item.icon ? getNativeIcon(item.icon) : null;
            barButtonItem = image ? UIBarButtonItem.alloc().initWithImageMenu(image, menu) : UIBarButtonItem.alloc().initWithTitleMenu(item.text + '', menu);
            barButtonItem.accessibilityLabel = item.text;
        } else {
            // @ts-ignore
            barButtonItem = super.createBarButtonItem(item);
        }
        if (item instanceof AppBarItem && barButtonItem) {
            barButtonItem.enabled = item.isEnabled !== false;
            applyBadge(barButtonItem, item.badge);
        }
        if (item instanceof AppBarItem && item.glass === false && barButtonItem && 'hidesSharedBackground' in barButtonItem) {
            // iOS 26
            (barButtonItem as any).hidesSharedBackground = true;
        }
        if (item instanceof AppBarItem && item.prominent && barButtonItem && 'style' in barButtonItem) {
            // UIBarButtonItemStylePlain = 0, Done / prominent = 2
            barButtonItem.style = 2 as UIBarButtonItemStyle;
        }
        return barButtonItem;
    }

    private _autoSizeReady = false;
    private _pushed = false;
    private _trackingDeferred = false;

    private applyAppBar() {
        const page = this.page;
        const viewController = page?.ios as UIViewController;
        const navigationItem = viewController?.navigationItem;
        const navController = viewController?.navigationController;
        if (!navigationItem || !navController) {
            return;
        }
        const navigationBar = navController.navigationBar;
        const size = this.size || 'small';
        const behavior = this.scrollBehavior || 'none';

        // large title. `Automatic` collapses to an inline title but follows the state of the previous page: it is only large on the root page of the Frame.
        // `Always` shows the large title on a pushed page, but UIKit never shows the inline title once collapsed.
        const isRoot = navController.viewControllers.indexOfObject(viewController) === 0;
        if (size !== 'small' && !navigationBar.prefersLargeTitles) {
            navigationBar.prefersLargeTitles = true;
            // on the first presentation UIKit does not lay out the large title by itself
            navigationBar.sizeToFit();
        }
        if ('style' in navigationItem) {
            // UINavigationItemStyle: 0 navigator (centered title), 1 browser (leading title)
            (navigationItem as any).style = this.titleAlignment === 'leading' ? 1 : 0;
        }
        navigationItem.largeTitleDisplayMode =
            size === 'small' ? UINavigationItemLargeTitleDisplayMode.Never : isRoot ? UINavigationItemLargeTitleDisplayMode.Automatic : UINavigationItemLargeTitleDisplayMode.Always;

        // appearances: one for the bar when content scrolls under it (standard) and one at the top (scroll edge)
        const base = (navigationBar.standardAppearance ?? UINavigationBarAppearance.new()).copy();
        const standard = base.copy();
        const edge = base.copy();
        const barColor = standard.backgroundColor;
        const tinted = barColor ? barColor.colorWithAlphaComponent(0.4) : null;
        if (this.translucent) {
            // the content scrolls under the bar: a blur tinted with the color of the bar, see through at the top
            standard.backgroundEffect = UIBlurEffect.effectWithStyle(UIBlurEffectStyle.SystemThinMaterial);
            standard.backgroundColor = tinted;
            edge.configureWithTransparentBackground();
            edge.shadowColor = UIColor.clearColor;
        } else if (behavior === 'lift') {
            edge.shadowColor = UIColor.clearColor;
        }
        // css font of the bar (font-size, font-weight, font-family) for the title
        if (this.style.fontInternal && (this.style.fontSize || this.style.fontWeight || this.style.fontFamily)) {
            const font = this.style.fontInternal.getUIFont(UIFont.systemFontOfSize(17));
            for (const appearance of [standard, edge]) {
                const attributes = NSMutableDictionary.dictionaryWithDictionary((appearance.titleTextAttributes ?? NSDictionary.new()) as any);
                attributes.setObjectForKey(font, NSFontAttributeName);
                appearance.titleTextAttributes = attributes as any;
            }
        }
        // the font props of the title: the inline and the large title (the size of the large one defaults to the system one)
        if (this.titleFontFamily || this.titleFontSize || this.titleFontWeight) {
            const inline = createFont(this.titleFontFamily, this.titleFontSize, this.titleFontWeight, 17);
            const large = createFont(this.titleFontFamily, this.titleFontSize, this.titleFontWeight, 34);
            for (const appearance of [standard, edge]) {
                const attributes = NSMutableDictionary.dictionaryWithDictionary((appearance.titleTextAttributes ?? NSDictionary.new()) as any);
                attributes.setObjectForKey(inline, NSFontAttributeName);
                appearance.titleTextAttributes = attributes as any;
                const largeAttributes = NSMutableDictionary.dictionaryWithDictionary((appearance.largeTitleTextAttributes ?? NSDictionary.new()) as any);
                largeAttributes.setObjectForKey(large, NSFontAttributeName);
                appearance.largeTitleTextAttributes = largeAttributes as any;
            }
        }
        // a large title never wraps on iOS: the lines after the first one are drawn by the plugin (see applyLargeTitleLines).
        // Changing its font in the first pass of a push draws the title halfway down until the page is laid out: the first pass is skipped.
        const maxLines = size === 'small' ? 1 : this.titleMaxLines || 1;
        const fitLarge = size !== 'small' && (this.titleAutoSize || maxLines > 1) && this.title && !this.formattedTitle;
        let largeLines: string[] = null;
        let largeFont: UIFont = null;
        if (fitLarge && !this._autoSizeReady) {
            this._autoSizeReady = true;
            setTimeout(() => this.applyAppBar(), 0);
        }
        if (fitLarge && this._autoSizeReady) {
            const available = (navigationBar.bounds.size.width || UIScreen.mainScreen.bounds.size.width) - LARGE_TITLE_MARGINS;
            const minSize = this.titleMinFontSize || 17;
            let fontSize = this.titleFontSize || 34;
            largeFont = createFont(this.titleFontFamily, fontSize, this.titleFontWeight ?? 'bold', 34);
            largeLines = wrapLines(String(this.title), largeFont, available);
            while (this.titleAutoSize && largeLines.length > maxLines && fontSize > minSize) {
                fontSize -= 1;
                largeFont = createFont(this.titleFontFamily, fontSize, this.titleFontWeight ?? 'bold', 34);
                largeLines = wrapLines(String(this.title), largeFont, available);
            }
            for (const appearance of [standard, edge]) {
                const largeAttributes = NSMutableDictionary.dictionaryWithDictionary((appearance.largeTitleTextAttributes ?? NSDictionary.new()) as any);
                largeAttributes.setObjectForKey(largeFont, NSFontAttributeName);
                appearance.largeTitleTextAttributes = largeAttributes as any;
            }
        }
        // the color of the bar for the title: the one of the navigation bar is only updated after this, the title would follow one change late
        if (this.color) {
            const titleColor = (this.color instanceof Color ? this.color : new Color(this.color as any)).ios;
            for (const appearance of [standard, edge]) {
                const attributes = NSMutableDictionary.dictionaryWithDictionary((appearance.titleTextAttributes ?? NSDictionary.new()) as any);
                attributes.setObjectForKey(titleColor, NSForegroundColorAttributeName);
                appearance.titleTextAttributes = attributes as any;
            }
        }
        // iOS 26: the subtitle and the large title have their own text attributes
        for (const appearance of [standard, edge]) {
            const attributes = appearance.titleTextAttributes;
            if (attributes) {
                const color = attributes.objectForKey(NSForegroundColorAttributeName);
                // the subtitle and the large subtitle keep the system font (size, weight) with the color of the title, unless the font props are set
                const subtitleAttributes: Record<string, unknown> = {};
                if (this.subtitleFontFamily || this.subtitleFontSize || this.subtitleFontWeight) {
                    subtitleAttributes[NSFontAttributeName] = createFont(this.subtitleFontFamily, this.subtitleFontSize, this.subtitleFontWeight, 17);
                }
                if (color) {
                    subtitleAttributes[NSForegroundColorAttributeName] = color;
                }
                if (Object.keys(subtitleAttributes).length) {
                    for (const key of ['subtitleTextAttributes', 'largeSubtitleTextAttributes']) {
                        if (key in (appearance as any)) {
                            (appearance as any)[key] = subtitleAttributes;
                        }
                    }
                }
                // the large title has the color of the title
                if (color) {
                    const large = NSMutableDictionary.dictionaryWithDictionary((appearance.largeTitleTextAttributes ?? NSDictionary.new()) as any);
                    large.setObjectForKey(color, NSForegroundColorAttributeName);
                    appearance.largeTitleTextAttributes = large as any;
                }
            }
        }
        navigationItem.standardAppearance = standard;
        navigationItem.compactAppearance = standard;
        navigationItem.scrollEdgeAppearance = edge;

        // hide on swipe
        navController.hidesBarsOnSwipe = behavior === 'hide';

        // title with spans and subtitle (iOS 26)
        if (this.formattedTitle && !this.titleView) {
            const attributed = createNativeFormattedText(this.formattedTitle) as NSAttributedString;
            if (navigationItem.respondsToSelector('setAttributedTitle:')) {
                (navigationItem as any).attributedTitle = attributed;
            } else {
                const label = UILabel.new();
                label.attributedText = attributed;
                label.sizeToFit();
                navigationItem.titleView = label;
            }
            this._hadFormattedTitle = true;
        } else if (this._hadFormattedTitle) {
            // clearing the attributed title also clears the title: set it again
            this._hadFormattedTitle = false;
            if (navigationItem.respondsToSelector('setAttributedTitle:')) {
                (navigationItem as any).attributedTitle = null;
            }
            navigationItem.titleView = this.titleView?.ios ?? null;
            navigationItem.title = this.title;
        }
        if (navigationItem.respondsToSelector('setSubtitle:')) {
            (navigationItem as any).subtitle = this.subtitle ?? null;
        }
        this.applyLargeTitleLines(navigationItem, maxLines > 1 ? largeLines : null, largeFont);
        // the system title is not tappable: a tappable one is drawn by the plugin (a large title is not, the collapsed one is: see updateInlineTitle)
        const wasCollapsed = this._inlineTitleShown;
        if (size === 'small') {
            this.setInlineTitleShown(false);
        }
        if (size === 'small' && !this.titleView && this.hasListeners(AppBarBase.titleTapEvent)) {
            navigationItem.titleView = this.createTappableTitleView(navigationItem);
            this._hadTapTitle = true;
        } else if (this._hadTapTitle || (wasCollapsed && size === 'small')) {
            this._hadTapTitle = false;
            navigationItem.titleView = this.titleView?.ios ?? null;
        }

        // the core clears the title view on each update: the one of the collapsed title is put back
        if (size !== 'small' && this._inlineTitleShown && !this.titleView && navigationItem.largeTitleDisplayMode === UINavigationItemLargeTitleDisplayMode.Always) {
            this.showInlineTitle(navigationItem, navigationBar);
        }

        this.applyOverflowSafeArea();
        this.applyToolbarAppearance(navController, tinted);
        this.applyBottomItems(viewController, navController);
        this.applySearch(navigationItem, behavior);
        this.applyScrollTarget(viewController);
    }

    private _wrappedLargeTitle = false;

    /**
     * iOS 26: the large title is one line. The first line is the large title, the next ones (and the subtitle) are in the view below it, with the font of the title.
     */
    private applyLargeTitleLines(navigationItem: UINavigationItem, lines: string[], font: UIFont) {
        if (!navigationItem.respondsToSelector('setLargeSubtitleView:')) {
            return;
        }
        const item = navigationItem as any;
        if (!lines || lines.length < 2) {
            if (this._wrappedLargeTitle) {
                this._wrappedLargeTitle = false;
                item.largeTitle = null;
                item.largeSubtitleView = null;
            }
            return;
        }
        const maxLines = this.titleMaxLines;
        const color = this.color ? (this.color instanceof Color ? this.color : new Color(this.color as any)).ios : UIColor.labelColor;
        const width = (this.page?.ios as UIViewController).navigationController.navigationBar.bounds.size.width - LARGE_TITLE_MARGINS;
        const createLabel = (text: string, labelFont: UIFont, numberOfLines: number) => {
            const label = UILabel.new();
            label.text = text;
            label.font = labelFont;
            label.textColor = color;
            label.numberOfLines = numberOfLines;
            label.preferredMaxLayoutWidth = width;
            return label;
        };
        const rest = String(this.title).slice(lines[0].length).trim();
        const labels = [createLabel(rest, font, maxLines - 1)];
        if (this.subtitle) {
            labels.push(createLabel(this.subtitle, createFont(this.subtitleFontFamily, this.subtitleFontSize, this.subtitleFontWeight, 15), 1));
        }
        const stack = UIStackView.alloc().initWithArrangedSubviews(labels);
        stack.axis = UILayoutConstraintAxis.Vertical;
        stack.alignment = UIStackViewAlignment.Leading;
        this._wrappedLargeTitle = true;
        item.largeTitle = lines[0];
        item.largeSubtitleView = stack;
    }

    /** the title (and the subtitle where UIKit has none, before iOS 26) in a view with a tap recognizer */
    private createTappableTitleView(navigationItem: UINavigationItem) {
        const leading = this.titleAlignment === 'leading';
        const attributes = navigationItem.standardAppearance?.titleTextAttributes;
        const titleLabel = UILabel.new();
        titleLabel.font = createFont(this.titleFontFamily, this.titleFontSize, this.titleFontWeight ?? '600', 17);
        titleLabel.attributedText = this.formattedTitle
            ? (createNativeFormattedText(this.formattedTitle) as NSAttributedString)
            : NSAttributedString.alloc().initWithStringAttributes(this.title ?? '', attributes);
        const stack = UIStackView.alloc().initWithArrangedSubviews([titleLabel]);
        stack.axis = UILayoutConstraintAxis.Vertical;
        stack.alignment = leading ? UIStackViewAlignment.Leading : UIStackViewAlignment.Center;
        if (this.subtitle && !navigationItem.respondsToSelector('setSubtitle:')) {
            const subtitleLabel = UILabel.new();
            subtitleLabel.text = this.subtitle;
            subtitleLabel.font = createFont(this.subtitleFontFamily, this.subtitleFontSize, this.subtitleFontWeight, 12);
            subtitleLabel.textColor = UIColor.secondaryLabelColor;
            stack.addArrangedSubview(subtitleLabel);
        }
        this._titleTapHandler = TitleTapHandler.initWithOwner(this);
        stack.addGestureRecognizer(UITapGestureRecognizer.alloc().initWithTargetAction(this._titleTapHandler, 'tap'));
        stack.userInteractionEnabled = true;
        return stack;
    }

    private _bottomHandlers: BottomItemHandler[] = [];
    private hideBottomItems(viewController: UIViewController, navController: UINavigationController) {
        if (!navController.toolbarHidden) {
            navController.setToolbarHiddenAnimated(true, false);
        }
        viewController.setToolbarItemsAnimated(null, false);
        this._bottomHandlers = [];
    }
    /** the bottom toolbar of the navigation controller (Liquid Glass buttons on iOS 26) */
    private applyBottomItems(viewController: UIViewController, navController: UINavigationController) {
        const items = this.bottomItems;
        if (!items?.length) {
            this.hideBottomItems(viewController, navController);
            return;
        }
        const handlers: BottomItemHandler[] = [];
        const badges: [UIBarButtonItem, string | number | boolean][] = [];
        const barButtonItems = NSMutableArray.new<UIBarButtonItem>();
        const flexibleSpace = () => UIBarButtonItem.alloc().initWithBarButtonSystemItemTargetAction(UIBarButtonSystemItem.FlexibleSpace, null, null);
        let nbButtons = 0;
        for (const item of items) {
            if (item.spacer) {
                barButtonItems.addObject(flexibleSpace());
                continue;
            }
            if (item.search) {
                const searchItem = (viewController.navigationItem as any).searchBarPlacementBarButtonItem;
                if (searchItem) {
                    nbButtons++;
                    barButtonItems.addObject(searchItem);
                } else {
                    // before iOS 26 the search is in the bar at the top: its place keeps the other buttons at the end
                    barButtonItems.addObject(flexibleSpace());
                }
                continue;
            }
            const handler = BottomItemHandler.initWithOwnerItem(this, item);
            handlers.push(handler);
            const image = item.icon ? getNativeIcon(item.icon) : null;
            let barButtonItem: UIBarButtonItem;
            if (Utils.SDK_VERSION < 26) {
                barButtonItem = this.createLegacyBottomButton(item, image, handler);
            } else if (hasMenu(item.menu)) {
                const menu = createBarMenu(item.menu);
                barButtonItem = image ? UIBarButtonItem.alloc().initWithImageMenu(image, menu) : UIBarButtonItem.alloc().initWithTitleMenu(item.text + '', menu);
            } else {
                barButtonItem = image
                    ? UIBarButtonItem.alloc().initWithImageStyleTargetAction(image, UIBarButtonItemStyle.Plain, handler, 'tap')
                    : UIBarButtonItem.alloc().initWithTitleStyleTargetAction(item.text + '', UIBarButtonItemStyle.Plain, handler, 'tap');
            }
            barButtonItem.accessibilityLabel = item.text;
            barButtonItem.enabled = item.enabled !== false;
            // iOS 26: the tinted Liquid Glass button of the main action
            if (item.prominent && 'style' in barButtonItem) {
                barButtonItem.style = 2; // UIBarButtonItemStyle.Prominent
            }
            if (item.color) {
                barButtonItem.tintColor = (item.color instanceof Color ? item.color : new Color(item.color)).ios;
            }
            // iOS 26: each button in its own glass capsule (next to the search field)
            if ('sharesBackground' in barButtonItem) {
                (barButtonItem as any).sharesBackground = false;
            }
            badges.push([barButtonItem, item.badge]);
            barButtonItems.addObject(barButtonItem);
            nbButtons++;
        }
        if (!nbButtons) {
            // nothing to show (the search item does not exist before iOS 26): an empty toolbar is a visible bar before iOS 26
            this.hideBottomItems(viewController, navController);
            return;
        }
        // the handlers must stay alive
        this._bottomHandlers = handlers;
        viewController.setToolbarItemsAnimated(barButtonItems, false);
        navController.setToolbarHiddenAnimated(false, false);
        // the badge is set once the items are in the toolbar
        badges.forEach(([barButtonItem, badge]) => applyBadge(barButtonItem, badge));
    }

    /**
     * Before iOS 26 there are no glass buttons and the toolbar has no background: a button in the tint of the app is lost over the page.
     * It is a capsule on a blur in the color of the bar, the main action is filled.
     */
    private createLegacyBottomButton(item: AppBarBottomItem, image: UIImage, handler: BottomItemHandler) {
        const color = item.color ?? this.color;
        const nativeColor = color ? (color instanceof Color ? color : new Color(color as any)).ios : null;
        const configuration = item.prominent ? UIButtonConfiguration.filledButtonConfiguration() : UIButtonConfiguration.plainButtonConfiguration();
        configuration.cornerStyle = UIButtonConfigurationCornerStyle.Capsule;
        configuration.contentInsets = { top: 10, leading: 14, bottom: 10, trailing: 14 };
        if (image) {
            configuration.image = image;
        } else {
            configuration.title = item.text + '';
        }
        if (item.prominent) {
            configuration.baseBackgroundColor = nativeColor;
        } else {
            configuration.baseForegroundColor = nativeColor;
            configuration.background.visualEffect = UIBlurEffect.effectWithStyle(UIBlurEffectStyle.SystemThinMaterial);
        }
        const button = UIButton.buttonWithConfigurationPrimaryAction(configuration, null);
        if (hasMenu(item.menu)) {
            button.menu = createBarMenu(item.menu);
            button.showsMenuAsPrimaryAction = true;
        } else {
            button.addTargetActionForControlEvents(handler, 'tap', UIControlEvents.TouchUpInside);
        }
        button.accessibilityLabel = item.text;
        button.enabled = item.enabled !== false;
        return UIBarButtonItem.alloc().initWithCustomView(button);
    }

    private _overflowViews: View[] = [];
    /**
     * translucent: the content goes under the bars. The scroll target and its parents (up to the page) overflow the safe area
     * (`iosOverflowSafeArea`, a safe area expand of the NativeScript view, the page itself keeps its size), and UIKit adds the safe area
     * to the content inset of the scroll view: the first rows start below the bar, the next ones scroll under the blur.
     * (the page `iosIgnoreSafeArea` is not used: the page would be measured with the safe area size but laid out from the top of the screen,
     * the bottom of the content would be cut)
     */
    private applyOverflowSafeArea() {
        const wanted = this.translucent;
        const page = this.page;
        const target = wanted ? this.getScrollTarget() : null;
        const views: View[] = [];
        for (let view: View = target; view && view !== page; view = view.parent as View) {
            views.push(view);
        }
        if (wanted && !views.length) {
            return;
        }
        this._overflowViews.filter((view) => !views.includes(view)).forEach((view) => (view.iosOverflowSafeArea = false));
        views.forEach((view) => (view.iosOverflowSafeArea = true));
        this._overflowViews = views;
        page?.requestLayout();
    }

    /** the bottom toolbar is shared by all the pages of the Frame: follows the bar of the current page */
    private applyToolbarAppearance(navController: UINavigationController, tint: UIColor) {
        const toolbar = navController.toolbar;
        if (!toolbar) {
            return;
        }
        if (!toolbarDefaults.has(toolbar)) {
            toolbarDefaults.set(toolbar, { standard: toolbar.standardAppearance?.copy(), edge: toolbar.scrollEdgeAppearance?.copy() });
        }
        if (this.translucent && Utils.SDK_VERSION < 26) {
            // before iOS 26 there are no glass buttons: the buttons float over the page, without a full width bar
            const appearance = UIToolbarAppearance.new();
            appearance.configureWithTransparentBackground();
            toolbar.standardAppearance = appearance;
            toolbar.scrollEdgeAppearance = appearance;
            toolbar.compactAppearance = appearance;
        } else if (this.translucent) {
            const appearance = UIToolbarAppearance.new();
            appearance.configureWithDefaultBackground();
            appearance.backgroundEffect = UIBlurEffect.effectWithStyle(UIBlurEffectStyle.SystemThinMaterial);
            appearance.backgroundColor = tint;
            toolbar.standardAppearance = appearance;
            toolbar.scrollEdgeAppearance = appearance;
            toolbar.compactAppearance = appearance;
        } else {
            const defaults = toolbarDefaults.get(toolbar);
            toolbar.standardAppearance = defaults.standard;
            toolbar.scrollEdgeAppearance = defaults.edge;
            toolbar.compactAppearance = defaults.standard;
        }
    }

    private applySearch(navigationItem: UINavigationItem, behavior: AppBarScrollBehavior) {
        if (!this.searchable) {
            navigationItem.searchController = null;
            this.setSearchExpanded(false);
            return;
        }
        if (!this._searchController) {
            const controller = UISearchController.alloc().initWithSearchResultsController(null);
            this._searchDelegate = SearchDelegate.initWithOwner(this);
            controller.searchResultsUpdater = this._searchDelegate;
            controller.searchBar.delegate = this._searchDelegate;
            controller.delegate = this._searchDelegate;
            controller.obscuresBackgroundDuringPresentation = false;
            this._searchController = controller;
        }
        const searchBar = this._searchController.searchBar;
        searchBar.placeholder = this.searchHint ?? null;
        // the field follows the color of the bar
        const color = this.color instanceof Color ? this.color : this.color ? new Color(this.color as any) : null;
        const field = searchBar.searchTextField;
        if (color && field) {
            field.textColor = color.ios;
            field.tintColor = color.ios;
            field.leftView && (field.leftView.tintColor = color.ios);
            if (this.searchHint) {
                field.attributedPlaceholder = NSAttributedString.alloc().initWithStringAttributes(this.searchHint, {
                    [NSForegroundColorAttributeName]: new Color(150, color.r, color.g, color.b).ios
                } as any);
            }
        }
        // the search bar stays visible unless the bar scrolls away
        navigationItem.hidesSearchBarWhenScrolling = behavior === 'hide';
        if ('preferredSearchBarPlacement' in navigationItem) {
            // iOS 16+: the search bar under the title, as with large titles
            (navigationItem as any).preferredSearchBarPlacement = SEARCH_PLACEMENTS[this.searchPlacement || 'stacked'] ?? 2;
        }
        if ('searchBarPlacementAllowsToolbarIntegration' in navigationItem) {
            (navigationItem as any).searchBarPlacementAllowsToolbarIntegration = !!this.bottomItems?.some((item) => item.search);
        }
        navigationItem.searchController = this._searchController;
        (this.page.ios as UIViewController).definesPresentationContext = true;
    }

    /**
     * Coming back to a page after a page without bar was over it, UIKit lays the bar out from the inset it sees: with an automatic inset it shrinks while the page appears,
     * and the large title collapses. While the page comes back the inset is a fixed one, the one the page had when it was left; the automatic inset is back once it is shown.
     */
    private freezeInsetOnReturn(target: View, scrollView: UIScrollView) {
        const page = this.page;
        if (target['_appBarInsetFrozen'] || !page) {
            return;
        }
        target['_appBarInsetFrozen'] = true;
        let saved: { top: number; bottom: number } = null;
        let frozen = false;
        page.on('navigatingFrom', () => {
            saved = { top: scrollView.adjustedContentInset.top, bottom: scrollView.adjustedContentInset.bottom };
        });
        page.on('navigatingTo', () => {
            if (!saved) {
                return;
            }
            frozen = true;
            scrollView.contentInsetAdjustmentBehavior = UIScrollViewContentInsetAdjustmentBehavior.Never;
            //@ts-expect-error missing typing
            scrollView.contentInset = UIEdgeInsetsMake(saved.top, 0, saved.bottom, 0);
            scrollView.contentOffset = CGPointMake(scrollView.contentOffset.x, -saved.top);
        });
        page.on('navigatedTo', () => {
            if (!frozen) {
                return;
            }
            frozen = false;
            saved = null;
            //@ts-expect-error missing typing
            scrollView.contentInset = UIEdgeInsetsMake(0, 0, 0, 0);
            scrollView.contentInsetAdjustmentBehavior = UIScrollViewContentInsetAdjustmentBehavior.Automatic;
            scrollView.contentOffset = CGPointMake(scrollView.contentOffset.x, -scrollView.adjustedContentInset.top);
        });
    }

    private _inlineTitleTarget: View;
    private _inlineTitleListener: () => void;
    private _inlineTitleShown = false;

    private setInlineTitleShown(shown: boolean) {
        if (this._inlineTitleShown !== shown) {
            this._inlineTitleShown = shown;
            this.applyCollapsedItems();
        }
    }
    /** the items which leave their place to the small title: set here, not by the app, so that it is done with the title */
    private applyCollapsedItems() {
        const visibility = this._inlineTitleShown ? 'collapse' : 'visible';
        for (const item of (this.actionItems?.getItems() ?? []) as AppBarItem[]) {
            if (item.hideWhenTitleCollapsed && item.visibility !== visibility) {
                item.visibility = visibility;
            }
        }
    }

    /**
     * A large title on a pushed page uses the UIKit `Always` mode, which never shows the inline title once collapsed:
     * a title view is shown while the bar is collapsed (the height of the bar tells).
     */
    private observeInlineTitle(target: View) {
        const viewController = this.page?.ios as UIViewController;
        if (!viewController || this._inlineTitleTarget === target) {
            return;
        }
        if (this._inlineTitleTarget) {
            this._inlineTitleTarget.off('scroll', this._inlineTitleListener);
        }
        this._inlineTitleTarget = target;
        this._inlineTitleListener = () => this.updateInlineTitle();
        target.on('scroll', this._inlineTitleListener);
    }

    private updateInlineTitle() {
        const viewController = this.page?.ios as UIViewController;
        const navigationItem = viewController?.navigationItem;
        const navigationBar = viewController?.navigationController?.navigationBar;
        if (!navigationItem || !navigationBar || this.titleView || this.size === 'small' || navigationItem.largeTitleDisplayMode !== UINavigationItemLargeTitleDisplayMode.Always) {
            return;
        }
        // collapsed from how far the content is scrolled, not from the height of the bar: it gets stretched while the content bounces at the top
        const scrollView = findScrollView(this._inlineTitleTarget);
        const scrolled = scrollView ? scrollView.contentOffset.y + scrollView.adjustedContentInset.top : 0;
        const collapsed = this._inlineTitleShown ? scrolled > 4 : scrolled > 36;
        if (collapsed === this._inlineTitleShown) {
            return;
        }
        this.setInlineTitleShown(collapsed);
        if (!collapsed) {
            navigationItem.titleView = null;
            return;
        }
        this.showInlineTitle(navigationItem, navigationBar);
    }

    private showInlineTitle(navigationItem: UINavigationItem, navigationBar: UINavigationBar) {
        if (this.hasListeners(AppBarBase.titleTapEvent)) {
            navigationItem.titleView = this.createTappableTitleView(navigationItem);
            return;
        }
        const label = UILabel.new();
        label.textAlignment = NSTextAlignment.Center;
        const attributes = (navigationItem.standardAppearance ?? navigationBar.standardAppearance)?.titleTextAttributes;
        const text = NSMutableAttributedString.new();
        const title = this.formattedTitle ? (createNativeFormattedText(this.formattedTitle) as NSAttributedString) : NSAttributedString.alloc().initWithStringAttributes(this.title ?? '', attributes);
        text.appendAttributedString(title);
        label.attributedText = text;
        label.sizeToFit();
        navigationItem.titleView = label;
    }

    /**
     * iOS 26: the system scroll edge effect fills the area under the bars with a solid / faded band, the content is hidden there.
     * A translucent bar shows the content under its own blur: the effect is hidden.
     */
    private applyScrollEdgeEffect(scrollView: UIScrollView) {
        const effects = scrollView as unknown as Record<'topEdgeEffect' | 'bottomEdgeEffect', { hidden: boolean }>;
        if (!effects.topEdgeEffect) {
            return;
        }
        effects.topEdgeEffect.hidden = this.translucent;
        effects.bottomEdgeEffect.hidden = this.translucent;
    }

    /**
     * The scrolling view covers the whole page, under the bars, and UIKit insets its content for them.
     * NativeScript would otherwise lay it out in the safe area, which follows the large title while the content scrolls:
     * it was laid out again while UIKit adjusted its inset, so the content jumped when the large title came back.
     */
    private pinScrollTarget(target: View, scrollView: UIScrollView, viewController: UIViewController) {
        if (target['_appBarPinned'] || target.nativeViewProtected !== scrollView) {
            return;
        }
        target['_appBarPinned'] = true;
        if (scrollView.contentInsetAdjustmentBehavior === UIScrollViewContentInsetAdjustmentBehavior.Never) {
            scrollView.contentInsetAdjustmentBehavior = UIScrollViewContentInsetAdjustmentBehavior.Automatic;
        }
        // only the sides keep the layout of NativeScript. The frame is set once: NativeScript first sets the one it computed, which resets the content offset
        const modifyFrame = (target as any)._modifyNativeViewFrame.bind(target);
        (target as any)._modifyNativeViewFrame = (nativeView: UIView, frame: CGRect) => {
            const parent = nativeView.superview;
            const root = viewController.view;
            if (!parent || !root?.window) {
                modifyFrame(nativeView, frame);
                return;
            }
            const full = parent.convertRectFromView(root.bounds, root);
            const pinned = CGRectMake(frame.origin.x, full.origin.y, frame.size.width, full.size.height);
            if (!CGRectEqualToRect(nativeView.frame, pinned)) {
                nativeView.frame = pinned;
            }
        };
        (target as any)._cachedFrame = null;
        target.requestLayout();
    }

    /**
     * On a pushed page with a subtitle (iOS 26) the bar is taller than at the first layout: when UIKit tracks the scroll view from the start of the push, the offset looks scrolled
     * and the large title collapses for the whole push (it comes back at the end). UIKit then tracks the scroll view only once the push is over.
     * Without a subtitle, or pushed from a large bar with a subtitle, the first inset is the right one.
     */
    private shouldDeferScrollTracking(viewController: UIViewController) {
        if (this._pushed || this.size === 'small' || !this.subtitle || !viewController.navigationItem.respondsToSelector('setSubtitle:') || !viewController.transitionCoordinator) {
            return false;
        }
        const controllers = viewController.navigationController.viewControllers;
        const index = controllers.indexOfObject(viewController);
        if (index <= 0) {
            return false;
        }
        const previous = controllers.objectAtIndex(index - 1).navigationItem;
        return previous.largeTitleDisplayMode === UINavigationItemLargeTitleDisplayMode.Never || !previous.subtitle;
    }

    private applyScrollTarget(viewController: UIViewController) {
        const target = this.getScrollTarget();
        if (!target) {
            return;
        }
        const scrollView = findScrollView(target);
        if (scrollView) {
            this.applyScrollEdgeEffect(scrollView);
            if (this.shouldDeferScrollTracking(viewController)) {
                if (!this._trackingDeferred) {
                    this._trackingDeferred = true;
                    this.page.once('navigatedTo', () => {
                        this._pushed = true;
                        (viewController as any).setContentScrollViewForEdge(scrollView, NSDirectionalRectEdge.Top);
                    });
                }
            } else {
                (viewController as any).setContentScrollViewForEdge(scrollView, NSDirectionalRectEdge.Top);
            }
            // the bottom toolbar follows the same scrolling view (scroll edge effect under the glass buttons)
            (viewController as any).setContentScrollViewForEdge(scrollView, NSDirectionalRectEdge.Bottom);
            this.observeInlineTitle(target);
            this.pinScrollTarget(target, scrollView, viewController);
            if (this.size !== 'small') {
                this.freezeInsetOnReturn(target, scrollView);
            }
        } else if (!this._scrollTargetLoadedHandler) {
            // not created yet
            this._scrollTargetLoadedHandler = () => {
                target.off('loaded', this._scrollTargetLoadedHandler);
                this._scrollTargetLoadedHandler = null;
                this.update();
            };
            target.on('loaded', this._scrollTargetLoadedHandler);
        }
    }
}

/**
 * iOS: the navigation controller of the Frame already owns the bar (large title, blur, scroll edge effect): the page is a regular Page.
 */
export class AppPage extends Page {
    scrollBehavior: AppBarScrollBehavior = 'none';
    private _overlay: View;

    /** views anchored to the page (a FAB, a bottom bar...) instead of the scrolling content: they are laid out over the content */
    get overlay() {
        return this._overlay;
    }
    set overlay(value: View) {
        if (this._overlay === value) {
            return;
        }
        if (this._overlay) {
            this._removeView(this._overlay);
        }
        this._overlay = value;
        if (value) {
            this._addView(value);
        }
    }

    _addChildFromBuilder(name: string, value: any) {
        if (value instanceof AppPageOverlay) {
            this.overlay = value;
        } else if (value instanceof AppPageSearchContent) {
            // Android only (full screen search)
        } else if (value instanceof AppBarBase) {
            // core only matches the constructor name 'ActionBar' (@akylas/nativescript)
            this.actionBar = value;
        } else {
            super._addChildFromBuilder(name, value);
        }
    }

    eachChildView(callback: (child: View) => boolean) {
        super.eachChildView(callback);
        if (this._overlay) {
            callback(this._overlay);
        }
    }

    onMeasure(widthMeasureSpec: number, heightMeasureSpec: number) {
        super.onMeasure(widthMeasureSpec, heightMeasureSpec);
        if (this._overlay) {
            const width = Utils.layout.getMeasureSpecSize(widthMeasureSpec);
            const height = Utils.layout.getMeasureSpecSize(heightMeasureSpec);
            View.measureChild(this, this._overlay, Utils.layout.makeMeasureSpec(width, Utils.layout.EXACTLY), Utils.layout.makeMeasureSpec(height, Utils.layout.EXACTLY));
        }
    }

    onLayout(left: number, top: number, right: number, bottom: number) {
        super.onLayout(left, top, right, bottom);
        if (this._overlay) {
            // inside the safe area (also when the content ignores it)
            const safeArea = (this.nativeViewProtected as UIView).safeAreaInsets;
            const insets = {
                left: Utils.layout.toDevicePixels(safeArea.left),
                top: Utils.layout.toDevicePixels(safeArea.top),
                right: Utils.layout.toDevicePixels(safeArea.right),
                bottom: Utils.layout.toDevicePixels(safeArea.bottom)
            };
            View.layoutChild(this, this._overlay, insets.left, insets.top, right - insets.right, bottom - insets.bottom);
        }
    }
}
