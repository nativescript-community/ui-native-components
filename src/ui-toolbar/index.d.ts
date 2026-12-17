/**
 * Toolbar for a custom action bar: a title, a navigation icon, action items and an overflow menu.
 * Android: Material 3 `MaterialToolbar`. iOS: a `UINavigationBar` used as a view, its bar buttons get the Liquid Glass capsules on iOS 26.
 * `background-color` and `color` apply to the bar and its icons.
 * @module @nativescript-community/ui-toolbar
 */

import { EventData, View } from '@nativescript/core';
import { ToolbarItem, ToolbarProperties, ToolbarShowAsAction } from './index-common';
export { ToolbarItem, ToolbarProperties, ToolbarShowAsAction };

export interface ToolbarItemTapEventData extends EventData {
    item: ToolbarItem;
}

export interface Toolbar extends ToolbarProperties {}
export class Toolbar extends View {
    /** name of the event raised when an action is tapped */
    static itemTapEvent: string;
    /** name of the event raised when the navigation icon is tapped */
    static navigationTapEvent: string;
}
