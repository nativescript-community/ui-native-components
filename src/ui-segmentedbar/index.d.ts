/**
 * SegmentedBar component: core SegmentedBar augmented with icon items (`src`, SF Symbols with `sys://`, font icons with `font://`).
 * Android uses MaterialButtonToggleGroup. iOS uses the native UISegmentedControl.
 * @module @nativescript-community/ui-segmentedbar
 */

import { SegmentedBar as CoreSegmentedBar, SegmentedBarItem as CoreSegmentedBarItem } from '@nativescript/core';
import { SegmentedBarItemProperties, SegmentedBarProperties } from './index-common';

export { SegmentedBarItemProperties, SegmentedBarProperties };

export interface SegmentedBarItem extends SegmentedBarItemProperties {}
// typed as a core item, which is what `SegmentedBar.items` (and the `items` attribute of the element) holds
export class SegmentedBarItem extends CoreSegmentedBarItem {}

export interface SegmentedBar extends SegmentedBarProperties {}
export class SegmentedBar extends CoreSegmentedBar {}
