/**
 * Menus.
 * Android uses the Material 3 PopupMenu. iOS uses the native UIMenu: shown from a view (iOS 17.4+, an action sheet before) or as a context menu.
 * @module @nativescript-community/ui-menu
 */

import { FormattedString, ImageSource, View } from '@nativescript/core';
import { ContextMenuOptions, MenuItem, ShowMenuOptions } from './index-common';
export * from './index-common';

/** colors of the Android menu: the ones of the Material theme, unless set here (the app theme can differ from the activity theme) */
export interface MenuColors {
    surface: string;
    row: string;
    selected: string;
    onSelected: string;
    onSurface: string;
    onSurfaceVariant: string;
    accent: string;
    onAccent: string;
    outline: string;
    error: string;
}

/** Android: sets the colors of the menus. No-op on iOS (the system menu follows the system appearance). */
export function setMenuColors(colors: Partial<MenuColors>): void;

/**
 * Shows a menu attached to the `anchor` view.
 * @returns the selected item, or undefined when the menu is dismissed
 */
export function showMenu(options: ShowMenuOptions): Promise<MenuItem | undefined>;

/**
 * Sets a menu shown on long press of the view (native context menu on iOS).
 * @returns a function removing the menu
 */
export function setContextMenu(view: View, options: ContextMenuOptions): () => void;

/**
 * iOS only: builds a native UIMenu from the items (UIBarButtonItem / UIButton `menu`).
 */
export function createNativeMenu(items: MenuItem[], title?: string, onSelect?: (item: MenuItem) => void): any;

/** iOS only: the UIImage of an icon (`sys://`, `res://`, file, ImageSource, FormattedString) */
export function getNativeIcon(icon: string | ImageSource | FormattedString): any;
