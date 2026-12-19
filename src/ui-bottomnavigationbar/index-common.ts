import { CSSType, CoercibleProperty, Color, CssProperty, EventData, ImageSource, Property, Style, View, booleanConverter } from '@nativescript/core';
import { cssProperty } from '@nativescript-community/ui-core';
import { observeScrollDirection } from '@nativescript-community/ui-core/scroll-hide';

/**
 * Event interface for tab pressed event
 *
 * @export
 * @interface TabPressedEventData
 * @extends {EventData}
 */
export interface TabPressedEventData extends EventData {
    index: number;
}

/**
 * Event interface for tab selected event
 *
 * @export
 * @interface TabSelectedEventData
 * @extends {EventData}
 */
export interface TabSelectedEventData extends EventData {
    oldIndex: number;
    newIndex: number;
}

/**
 * Event interface for tab reselected event
 *
 * @export
 * @interface TabReselectedEventData
 * @extends {EventData}
 */
export interface TabReselectedEventData extends EventData {
    index: number;
}

/**
 * Enum for Title Visibility options
 *
 * @export
 * @enum {number}
 */
export enum TitleVisibility {
    selected = 0,
    always = 1,
    never = 2
}

export const selectedTabIndexProperty = new CoercibleProperty<BottomNavigationBarBase, number>({
    name: 'selectedTabIndex',
    defaultValue: -1,
    affectsLayout: global.isIOS,
    valueChanged: (target, oldValue, newValue) => {
        target.onSelectedTabIndexChanged(oldValue, newValue);
    },
    coerceValue: (target, value) => {
        const items = target.items;
        if (items) {
            const max = items.length - 1;
            if (value < 0) {
                value = 0;
            }
            if (value > max) {
                value = max;
            }
        } else {
            value = -1;
        }

        return value;
    },
    valueConverter: (v) => parseInt(v, 10)
});

/**
 * The attributes of a `<uibottomnavigationbar>`: the JSX typings of the svelte bindings are built from this interface, so a
 * property is an element attribute when it is declared here. Merged into `BottomNavigationBarBase` below.
 */
export interface BottomNavigationBarProperties {
    /** the index of the selected tab */
    selectedTabIndex: number;
    /**
     * when the titles of the tabs are visible
     * @default TitleVisibility.always
     */
    titleVisibility: TitleVisibility;
    /**
     * the badge of a tab is removed when the tab is pressed
     * @default true
     */
    autoClearBadge: boolean;
    /** the scrolling view (collectionview, scrollview...): the bar slides out when the content scrolls down and comes back when it scrolls up */
    hideOnScroll: View;
    /**
     * iOS: the bar fills the frame it is given (its slot) and its items share it, instead of a bar as wide as the screen whose items hug their content (the compact size class).
     * Android: no effect, the bar always fills its slot.
     * @default false
     */
    compact: boolean;
    /** color of the selected tab */
    activeColor: Color;
    /** color of the unselected tabs */
    inactiveColor: Color;
    /** color of the badges */
    badgeColor: Color;
    /** color of the text of the badges */
    badgeTextColor: Color;
}
export interface BottomNavigationBarBase extends BottomNavigationBarProperties {}

@CSSType('BottomNavigationBar')
export abstract class BottomNavigationBarBase extends View {
    // TS 5.7 infers a symbol index signature from the `[property.setNative]` methods and the ones of the platform classes are not compatible with it (same as `TabStrip` in ui-core-tabs)
    [key: symbol]: (...args: any[]) => any | void;

    static tabPressedEvent = 'tabPressed';
    static tabSelectedEvent = 'tabSelected';
    static tabReselectedEvent = 'tabReselected';

    @cssProperty activeColor: Color;
    @cssProperty inactiveColor: Color;
    @cssProperty badgeColor: Color;
    @cssProperty badgeTextColor: Color;

    titleVisibility: TitleVisibility = TitleVisibility.always;
    private _stopObservingScroll: () => void;
    private _hidden = false;

    /** @internal */
    observeScroll(target: View) {
        this._stopObservingScroll?.();
        this._stopObservingScroll = target
            ? observeScrollDirection(target, (direction) => {
                  const hidden = direction === 'down';
                  if (hidden !== this._hidden) {
                      this._hidden = hidden;
                      this.animate({ translate: { x: 0, y: hidden ? this.getActualSize().height + 64 : 0 }, duration: 200 }).catch(() => null);
                  }
              })
            : null;
    }

    protected _items: BottomNavigationTabBase[] = [];

    get items(): BottomNavigationTabBase[] {
        return this._items;
    }

    onUnloaded() {
        this._stopObservingScroll?.();
        this._stopObservingScroll = null;
        super.onUnloaded();
    }

    onLoaded() {
        super.onLoaded();
        if (this.hideOnScroll && !this._stopObservingScroll) {
            this.observeScroll(this.hideOnScroll);
        }
        this._items.forEach((child) => {
            this.loadView(child);
            return true;
        });
    }

    selectTab(index: number): void {
        if (index === this.selectedTabIndex) {
            return;
        }

        this.selectTabNative(index);
    }

    _emitTabPressed(index: number) {
        const eventData: TabPressedEventData = {
            eventName: BottomNavigationBarBase.tabPressedEvent,
            object: this,
            index
        };
        this.notify(eventData);

        if (this.autoClearBadge) {
            this.removeBadge(index);
        }
    }

    _emitTabSelected(index: number) {
        this.onSelectedTabIndexChanged(this.selectedTabIndex, index);
        if (this.autoClearBadge) {
            this.removeBadge(index);
        }
    }

    _emitTabReselected(index: number) {
        const eventData: TabReselectedEventData = {
            eventName: BottomNavigationBarBase.tabReselectedEvent,
            object: this,
            index
        };
        this.notify(eventData);
    }

    _addChildFromBuilder(name: string, value: BottomNavigationTabBase): void {
        if (value instanceof BottomNavigationTabBase) {
            if (!this._items) {
                this._items = [];
            }
            this._items.push(value);
        }
    }

    showBadge(index: number, value?: number): void {
        this._items[index] && this._items[index].showBadge(value);
    }

    removeBadge(index: number): void {
        this._items[index] && this._items[index].removeBadge();
    }

    [selectedTabIndexProperty.setNative](value: number) {
        this.selectTab(value);
    }

    protected abstract selectTabNative(index: number): void;
    protected abstract createTabs(tabs: BottomNavigationTabBase[] | undefined): void;

    public onSelectedTabIndexChanged(oldIndex: number, newIndex: number): void {
        this.selectedTabIndex = newIndex;
        // to be overridden in platform specific files
        this.notify({
            eventName: BottomNavigationBarBase.tabSelectedEvent,
            object: this,
            oldIndex,
            newIndex
        } as TabSelectedEventData);
    }
}

export const hideOnScrollProperty = new Property<BottomNavigationBarBase, View>({
    name: 'hideOnScroll',
    valueChanged: (target, oldValue, newValue) => target.observeScroll(newValue)
});
export const tabsProperty = new Property<BottomNavigationBarBase, BottomNavigationTabBase[]>({
    name: 'tabs',
    affectsLayout: true
});

tabsProperty.register(BottomNavigationBarBase);
hideOnScrollProperty.register(BottomNavigationBarBase);

export const titleVisibilityProperty = new Property<BottomNavigationBarBase, TitleVisibility>({
    name: 'titleVisibility',
    equalityComparer: (x, y) => x === y,
    affectsLayout: true,
    valueConverter: (v) => (typeof v === 'string' ? TitleVisibility[v.toLowerCase()] : v)
});

titleVisibilityProperty.register(BottomNavigationBarBase);

export const compactProperty = new Property<BottomNavigationBarBase, boolean>({
    name: 'compact',
    defaultValue: false,
    affectsLayout: global.isIOS,
    valueConverter: booleanConverter
});

compactProperty.register(BottomNavigationBarBase);

export const autoClearBadgeProperty = new Property<BottomNavigationBarBase, boolean>({
    name: 'autoClearBadge',
    defaultValue: true,
    valueConverter: booleanConverter
});

autoClearBadgeProperty.register(BottomNavigationBarBase);

export const activeColorCssProperty = new CssProperty<Style, Color>({
    name: 'activeColor',
    cssName: 'active-color',
    equalityComparer: Color.equals,
    valueConverter: (v) => new Color(v)
});
activeColorCssProperty.register(Style);

export const inactiveColorCssProperty = new CssProperty<Style, Color>({
    name: 'inactiveColor',
    cssName: 'inactive-color',
    equalityComparer: Color.equals,
    valueConverter: (v) => new Color(v)
});
inactiveColorCssProperty.register(Style);
export const badgeColorCssProperty = new CssProperty<Style, Color>({
    name: 'badgeColor',
    cssName: 'badge-color',
    equalityComparer: Color.equals,
    valueConverter: (v) => new Color(v)
});
badgeColorCssProperty.register(Style);
export const badgeTextColorCssProperty = new CssProperty<Style, Color>({
    name: 'badgeTextColor',
    cssName: 'badge-text-color',
    equalityComparer: Color.equals,
    valueConverter: (v) => new Color(v)
});
badgeTextColorCssProperty.register(Style);
selectedTabIndexProperty.register(BottomNavigationBarBase);

// Bottom Navigation Tab

/**
 * The attributes of a `<uibottomnavigationtab>`: the JSX typings of the svelte bindings are built from this interface, so a
 * property is an element attribute when it is declared here. Merged into `BottomNavigationTabBase` below.
 */
export interface BottomNavigationTabProperties {
    title: string;
    /** a resource, a file, `font://` or `sys://` (iOS) */
    icon: string | ImageSource;
    /**
     * the tab can be selected, else it only raises `tabPressed`
     * @default true
     */
    isSelectable: boolean;
    /** color of the tab when it is selected */
    activeColor: Color;
    /** color of the tab when it is not selected */
    inactiveColor: Color;
}
export interface BottomNavigationTabBase extends BottomNavigationTabProperties {}

@CSSType('BottomNavigationTab')
export abstract class BottomNavigationTabBase extends View {
    @cssProperty title: string;
    @cssProperty icon: string | ImageSource;

    @cssProperty activeColor: Color;
    @cssProperty inactiveColor: Color;

    // constructor(args?: BottomNavigationTabProps) {
    //     super();
    //     if (!args) {
    //         return;
    //     }
    //     for (const k in args) {
    //         if (args.hasOwnProperty(k)) {
    //             this[k] = args[k];
    //         }
    //     }
    // }

    // abstract getNativeIcon(): any;
    abstract showBadge(value?: number): void;
    abstract removeBadge(): void;
}

export const isSelectableProperty = new Property<BottomNavigationTabBase, boolean>({
    name: 'isSelectable',
    defaultValue: true,
    valueConverter: booleanConverter
});

isSelectableProperty.register(BottomNavigationTabBase);

export const iconProperty = new Property<BottomNavigationTabBase, ImageSource>({
    name: 'icon',
    affectsLayout: true
});

iconProperty.register(BottomNavigationTabBase);
