import type { View } from '@nativescript/core';
import type { OverlayOptions } from './index';

// Not implemented on iOS: nothing is shown and nothing is kept.
export function addOverlay(view: View, options?: OverlayOptions): boolean {
    return false;
}

export function removeOverlay(view: View): boolean {
    return false;
}

export function hasOverlay(view: View): boolean {
    return false;
}
