/**
 * A floating surface for toolbars and groups of action buttons.
 * iOS: Liquid Glass (a system blur before iOS 26). Android: a Material 3 surface container pill, with elevation.
 * Put the buttons in it: `variant="text"` (Android) or `variant="plain"` (iOS) buttons keep the surface as the only visible shape.
 * It is a layout: use the children as in a GridLayout.
 * The shape is a capsule, set `border-radius` for another one.
 * @module @nativescript-community/ui-surface
 */

import { GridLayout } from '@nativescript/core';
import { SurfaceProperties, SurfaceVariant } from './index-common';
export { SurfaceProperties, SurfaceVariant };

export interface Surface extends SurfaceProperties {}
export class Surface extends GridLayout {}
