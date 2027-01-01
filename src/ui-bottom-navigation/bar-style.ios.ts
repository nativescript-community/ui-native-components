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
 */
export class BarStyle {
    private floating: CALayer;
    private shadow: CALayer;
    private track: CALayer;
    private indicator: CALayer;

    update(tabBar: UITabBar, options: BarStyleOptions) {
        const host = tabBar.superview?.layer;
        if (!host || !tabBar.window) {
            this.clear();
            return;
        }
        const { origin, size } = tabBar.frame;
        const capsule = CGRectMake(origin.x + CAPSULE_INSET, origin.y, size.width - 2 * CAPSULE_INSET, CAPSULE_HEIGHT);
        this.shadow = this.layerFor(this.shadow, options.elevation > 0);
        if (this.shadow) {
            drawShadow(this.shadow, capsule, options.elevation);
        }
        const floatingView = options.floatingView?.window ? options.floatingView : undefined;
        this.floating = this.layerFor(this.floating, !!floatingView && options.floatingElevation > 0);
        if (this.floating) {
            drawShadow(this.floating, floatingView.convertRectToView(floatingView.bounds, tabBar.superview), options.floatingElevation);
        }
        this.track = this.layerFor(this.track, !!options.trackColor);
        if (this.track) {
            this.track.frame = capsule;
            this.track.cornerRadius = capsule.size.height / 2;
            this.track.backgroundColor = options.trackColor.ios.CGColor;
            this.track.opacity = TRACK_OPACITY;
        }
        this.indicator = this.layerFor(this.indicator, !!options.indicatorColor && options.count > 1);
        if (this.indicator) {
            const barWidth = capsule.size.width + 2 * CAPSULE_INSET;
            const pitch = (barWidth - 2 * ITEM_INSET) / (options.count - 1);
            const height = capsule.size.height - 2 * LOZENGE_PADDING;
            this.indicator.frame = CGRectMake(ITEM_INSET + options.selectedIndex * pitch - LOZENGE_WIDTH / 2, capsule.origin.y + LOZENGE_PADDING, LOZENGE_WIDTH, height);
            this.indicator.cornerRadius = height / 2;
            this.indicator.backgroundColor = options.indicatorColor.ios.CGColor;
        }
        // inserting a layer again moves it: the order is fixed each time
        [this.floating, this.shadow, this.track, this.indicator].forEach((layer) => layer && host.insertSublayerBelow(layer, tabBar.layer));
    }

    clear() {
        [this.floating, this.shadow, this.track, this.indicator].forEach((layer) => layer?.removeFromSuperlayer());
        this.floating = this.shadow = this.track = this.indicator = undefined;
    }

    private layerFor(layer: CALayer, wanted: boolean) {
        if (!wanted) {
            layer?.removeFromSuperlayer();
            return undefined;
        }
        return layer ?? CALayer.layer();
    }
}

// only what is outside of the capsule is drawn: a layer shadow of the glass itself would show through it
function drawShadow(layer: CALayer, frame: CGRect, elevation: number) {
    const { height, width } = frame.size;
    const capsule = UIBezierPath.bezierPathWithRoundedRectCornerRadius(CGRectMake(0, 0, width, height), height / 2);
    layer.frame = frame;
    layer.shadowColor = UIColor.blackColor.CGColor;
    layer.shadowOpacity = 0.28;
    layer.shadowOffset = CGSizeMake(0, elevation);
    layer.shadowRadius = elevation * 1.6;
    layer.shadowPath = capsule.CGPath;
    const outside = UIBezierPath.bezierPathWithRect(CGRectMake(-100, -100, width + 200, height + 200));
    outside.appendPath(capsule);
    const mask = CAShapeLayer.layer();
    mask.path = outside.CGPath;
    mask.fillRule = 'even-odd';
    mask.frame = CGRectMake(0, 0, width, height);
    layer.mask = mask;
}
