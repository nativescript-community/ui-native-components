/**
 * BottomNavigationBar component: Material 3 NavigationBar on Android, native UITabBar on iOS
 * @module @nativescript-community/ui-bottomnavigationbar
 */

import { Color, EventData, ImageSource } from '@nativescript/core';
import { BottomNavigationBarBase, BottomNavigationBarProperties, BottomNavigationTabBase, BottomNavigationTabProperties, TabPressedEventData, TabReselectedEventData, TabSelectedEventData, TitleVisibility } from './index-common';

export { BottomNavigationBarProperties, BottomNavigationTabProperties, TabPressedEventData, TabReselectedEventData, TabSelectedEventData, TitleVisibility };

export declare class BottomNavigationBar extends BottomNavigationBarBase {
    static tabPressedEvent: string;
    static tabSelectedEvent: string;
    static tabReselectedEvent: string;
    readonly ios: any;
    readonly android: any;
    //@ts-ignore
    readonly items: BottomNavigationTab[];
    backgroundColor: Color;
    selectTab(index: number): void;
    showBadge(index: number, value?: number): void;
    removeBadge(index: number): void;
    on(event: 'tabPressed', callback: (args: TabPressedEventData) => void, thisArg?: any): void;
    on(event: 'tabSelected', callback: (args: TabSelectedEventData) => void, thisArg?: any): void;
    on(event: 'tabReselected', callback: (args: TabReselectedEventData) => void, thisArg?: any): void;

    // Needed when 'on' method is overriden.
    /**
     * @hidden
     */
    on(eventNames: string, callback: (data: EventData) => void, thisArg?: any): void;
    protected createTabs(tabs?: BottomNavigationTab[]): void;
    protected selectTabNative(index: number): void;
}

export declare class BottomNavigationTab extends BottomNavigationTabBase {
    icon: ImageSource;
    getNativeIcon(): any;
    showBadge(value?: number): void;
    removeBadge(): void;
}
