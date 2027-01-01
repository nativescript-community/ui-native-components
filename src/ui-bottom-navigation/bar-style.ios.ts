import { ElevationShadow } from '@nativescript-community/ui-core/elevation-shadow';
import type { Color } from '@nativescript/core';

// Measured on iOS 26: the tab bar is a capsule (21 in from the sides, 62 high) inside a bar as wide as the screen, the items are centered 74 from its edges
// and evenly spaced, the lozenge of the chosen item is 98 wide. There is no API for these, they may change with the system.
const CAPSULE_INSET = 21;
const CAPSULE_HEIGHT = 62;
const ITEM_INSET = 74;
const LOZENGE_WIDTH = 98;
const LOZENGE_PADDING = 6;
const TRACK_OPACITY = 0.8;

export interface BarStyleOptions {
    elevation?: number;
    trackColor?: Color;
    indicatorColor?: Color;
    selectedIndex: number;
    count: number;
    /** a view floating over the bar and the height of its shadow */
    floatingView?: UIView;
    floatingElevation?: number;
}

/**
 * The layers the tab bar gets under its glass, in the layer of its parent (the system draws a translucent capsule that has no shadow, no fill under it and a grey lozenge):
 * from the bottom the shadow of the floating view, the shadow of the bar, the track and the lozenge of the chosen item.
 * Each layer is drawn again only when what it depends on changed.
 */
export class BarStyle {
    private readonly floating = new ElevationShadow('ui-bottom-navigation.floating');
    private readonly shadow = new ElevationShadow('ui-bottom-navigation.shadow');
    private track: CALayer;
    private indicator: CALayer;
    private trackKey = '';
    private indicatorKey = '';
    private order = '';

    update(tabBar: UITabBar, options: BarStyleOptions) {
        const host = tabBar.superview?.layer;
        if (!host || !tabBar.window) {
            this.clear();
            return;
        }
        const { origin, size } = tabBar.frame;
        const capsule = CGRectMake(origin.x + CAPSULE_INSET, origin.y, size.width - 2 * CAPSULE_INSET, CAPSULE_HEIGHT);
        this.shadow.update(host, capsule, options.elevation, tabBar.layer);
        const floatingView = options.floatingView?.window ? options.floatingView : undefined;
        if (floatingView) {
            this.floating.update(host, floatingView.convertRectToView(floatingView.bounds, tabBar.superview), options.floatingElevation, tabBar.layer);
        } else {
            this.floating.remove();
        }
        this.updateTrack(host, tabBar, capsule, options.trackColor);
        this.updateIndicator(host, tabBar, capsule, options);
        this.reorder(host, tabBar);
    }

    clear() {
        this.floating.remove();
        this.shadow.remove();
        this.track?.removeFromSuperlayer();
        this.indicator?.removeFromSuperlayer();
        this.track = this.indicator = undefined;
        this.trackKey = this.indicatorKey = this.order = '';
    }

    private updateTrack(host: CALayer, tabBar: UITabBar, capsule: CGRect, color: Color) {
        if (!color) {
            this.track?.removeFromSuperlayer();
            this.track = undefined;
            this.trackKey = '';
            return;
        }
        const { origin, size } = capsule;
        const key = `${origin.x},${origin.y},${size.width},${size.height},${color.argb}`;
        if (this.track && key === this.trackKey) {
            return;
        }
        this.trackKey = key;
        this.track ??= namedLayer('ui-bottom-navigation.track');
        this.track.frame = capsule;
        this.track.cornerRadius = size.height / 2;
        this.track.backgroundColor = color.ios.CGColor;
        this.track.opacity = TRACK_OPACITY;
    }

    private updateIndicator(host: CALayer, tabBar: UITabBar, capsule: CGRect, options: BarStyleOptions) {
        if (!options.indicatorColor || options.count <= 1) {
            this.indicator?.removeFromSuperlayer();
            this.indicator = undefined;
            this.indicatorKey = '';
            return;
        }
        const { origin, size } = capsule;
        const key = `${origin.x},${origin.y},${size.width},${size.height},${options.indicatorColor.argb},${options.selectedIndex},${options.count}`;
        if (this.indicator && key === this.indicatorKey) {
            return;
        }
        this.indicatorKey = key;
        this.indicator ??= namedLayer('ui-bottom-navigation.indicator');
        const barWidth = size.width + 2 * CAPSULE_INSET;
        const pitch = (barWidth - 2 * ITEM_INSET) / (options.count - 1);
        const height = size.height - 2 * LOZENGE_PADDING;
        this.indicator.frame = CGRectMake(ITEM_INSET + options.selectedIndex * pitch - LOZENGE_WIDTH / 2, origin.y + LOZENGE_PADDING, LOZENGE_WIDTH, height);
        this.indicator.cornerRadius = height / 2;
        this.indicator.backgroundColor = options.indicatorColor.ios.CGColor;
    }

    // inserting a layer again moves it: done only when a layer came or went
    private reorder(host: CALayer, tabBar: UITabBar) {
        const layers = [this.floating.layer, this.shadow.layer, this.track, this.indicator].filter((layer) => layer);
        const key = layers.map((layer) => layer.name).join('|');
        if (key === this.order) {
            return;
        }
        this.order = key;
        layers.forEach((layer) => host.insertSublayerBelow(layer, tabBar.layer));
    }
}

function namedLayer(name: string) {
    const layer = CALayer.layer();
    layer.name = name;
    return layer;
}
