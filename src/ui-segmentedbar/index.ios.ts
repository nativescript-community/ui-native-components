import { createNativeFormattedText, renderAttributedStringToImage } from '@nativescript-community/ui-core/formatted-text';
import { Color, SegmentedBar as CoreSegmentedBar } from '@nativescript/core';
import { itemsProperty, selectedIndexProperty } from '@nativescript/core/ui/segmented-bar/segmented-bar-common';
import { SegmentedBarItem, apportionsSegmentWidthsByContentProperty, elevationProperty, thumbColorProperty, trackColorProperty } from './index-common';

export { SegmentedBarItem };

const SHADOW_LAYER = 'ui-segmentedbar.shadow';
const TRACK_TAG = 7301;
const THUMB_TAG = 7302;
const MAX_CELL_DEPTH = 8;

/**
 * Puts the title or the icon of the item at its position in the control.
 */
function applyItem(control: UISegmentedControl, item: SegmentedBarItem, index: number, insert = false) {
    let title = item.title;
    // a template image: tinted by the selection state
    let image = item.image?.ios ? (item.image.ios as UIImage).imageWithRenderingMode(item.imageIsOriginal ? UIImageRenderingMode.AlwaysOriginal : UIImageRenderingMode.AlwaysTemplate) : null;
    if (item.formattedText) {
        // the spans are drawn into an image: UISegmentedControl only shows plain titles
        const spansImage = renderAttributedStringToImage(createNativeFormattedText(item.formattedText, item.textOwner));
        if (spansImage) {
            image = spansImage;
            title = null;
        } else {
            title = item.formattedText.toString();
        }
    }
    if (item.accessibilityLabel && image) {
        // UISegmentedControl reads the accessibility label of the image of an icon segment
        image.accessibilityLabel = item.accessibilityLabel;
    }
    if (title) {
        insert ? control.insertSegmentWithTitleAtIndexAnimated(title, index, false) : control.setTitleForSegmentAtIndex(title, index);
    } else if (image) {
        insert ? control.insertSegmentWithImageAtIndexAnimated(image, index, false) : control.setImageForSegmentAtIndex(image, index);
    } else if (insert) {
        control.insertSegmentWithTitleAtIndexAnimated('', index, false);
    }
    // 0 is the automatic width
    control.setWidthForSegmentAtIndex(item.width > 0 ? item.width : 0, index);
}

export class SegmentedBar extends CoreSegmentedBar {
    items: SegmentedBarItem[];
    apportionsSegmentWidthsByContent: boolean;
    elevation: number;
    trackColor: Color;
    thumbColor: Color;
    private shadowLayer: CALayer;

    initNativeView() {
        super.initNativeView();
        // the default is not applied by the property
        (this.ios as UISegmentedControl).apportionsSegmentWidthsByContent = this.apportionsSegmentWidthsByContent;
    }

    [apportionsSegmentWidthsByContentProperty.setNative](value: boolean) {
        (this.ios as UISegmentedControl).apportionsSegmentWidthsByContent = value;
    }

    updateItem(item: SegmentedBarItem) {
        const index = this.items?.indexOf(item) ?? -1;
        if (this.ios && index >= 0) {
            applyItem(this.ios as UISegmentedControl, item, index);
        }
    }

    [itemsProperty.setNative](value: SegmentedBarItem[]) {
        const control = this.ios as UISegmentedControl;
        control.removeAllSegments();
        value?.forEach((item, index) => applyItem(control, item, index, true));
        selectedIndexProperty.coerce(this as any);
        // new segments have none selected, and coercing does not set again a value that did not change
        control.selectedSegmentIndex = this.selectedIndex;
    }

    [selectedIndexProperty.setNative](value: number) {
        (this.ios as UISegmentedControl).selectedSegmentIndex = value;
        this.updateStyle();
    }

    [elevationProperty.setNative]() {
        this.updateStyle();
    }

    [trackColorProperty.setNative]() {
        this.updateStyle();
    }

    [thumbColorProperty.setNative]() {
        this.updateStyle();
    }

    onLayout(left: number, top: number, right: number, bottom: number) {
        super.onLayout(left, top, right, bottom);
        this.updateStyle();
    }

    disposeNativeView() {
        this.shadowLayer?.removeFromSuperlayer();
        this.shadowLayer = undefined;
        super.disposeNativeView();
    }

    private updateStyle() {
        const control = this.ios as UISegmentedControl;
        const host = control?.superview?.layer;
        if (!host) {
            return;
        }
        this.updateShadow(control, host);
        this.updatePill(control, TRACK_TAG, this.trackColor, 1);
        this.updatePill(control, THUMB_TAG, this.thumbColor, 2);
        this.layoutPills(control);
        if (this.elevation) {
            this.unclipCell(control);
        }
    }

    // The shadow is a layer of the parent under the bar, cut by the shape of the bar: a shadow of the control itself would show through its glass
    private updateShadow(control: UISegmentedControl, host: CALayer) {
        if (!this.elevation) {
            this.shadowLayer?.removeFromSuperlayer();
            this.shadowLayer = undefined;
            return;
        }
        if (!this.shadowLayer) {
            this.shadowLayer = CALayer.layer();
            this.shadowLayer.name = SHADOW_LAYER;
            host.insertSublayerBelow(this.shadowLayer, control.layer);
        }
        const shadow = this.shadowLayer;
        const { height, width } = control.bounds.size;
        const capsule = UIBezierPath.bezierPathWithRoundedRectCornerRadius(CGRectMake(0, 0, width, height), height / 2);
        shadow.frame = control.frame;
        shadow.shadowColor = UIColor.blackColor.CGColor;
        shadow.shadowOpacity = 0.28;
        shadow.shadowOffset = CGSizeMake(0, this.elevation);
        shadow.shadowRadius = this.elevation * 1.6;
        shadow.shadowPath = capsule.CGPath;
        const outside = UIBezierPath.bezierPathWithRect(CGRectMake(-100, -100, width + 200, height + 200));
        outside.appendPath(capsule);
        const mask = CAShapeLayer.layer();
        mask.path = outside.CGPath;
        mask.fillRule = 'even-odd';
        mask.frame = CGRectMake(0, 0, width, height);
        shadow.mask = mask;
    }

    private updatePill(control: UISegmentedControl, tag: number, color: Color, index: number) {
        let pill = control.viewWithTag(tag);
        if (!color) {
            pill?.removeFromSuperview();
            return;
        }
        if (!pill) {
            pill = UIView.new();
            pill.tag = tag;
            pill.userInteractionEnabled = false;
            control.insertSubviewAtIndex(pill, index);
        }
        pill.backgroundColor = color.ios;
    }

    // the track covers the bar, the thumb follows the chosen segment (animated once it has a place)
    private layoutPills(control: UISegmentedControl) {
        const { height, width } = control.bounds.size;
        const track = control.viewWithTag(TRACK_TAG);
        if (track) {
            track.frame = control.bounds;
            track.layer.cornerRadius = height / 2;
            track.alpha = 0.85;
        }
        const thumb = control.viewWithTag(THUMB_TAG);
        if (thumb && control.numberOfSegments > 0 && control.selectedSegmentIndex >= 0) {
            const segmentWidth = width / control.numberOfSegments;
            const frame = CGRectMake(control.selectedSegmentIndex * segmentWidth + 2, 2, segmentWidth - 4, height - 4);
            thumb.layer.cornerRadius = (height - 4) / 2;
            thumb.layer.shadowColor = UIColor.blackColor.CGColor;
            thumb.layer.shadowOpacity = 0.18;
            thumb.layer.shadowOffset = CGSizeMake(0, 1);
            thumb.layer.shadowRadius = 3;
            if (thumb.frame.size.width > 0) {
                UIView.animateWithDurationAnimations(0.25, () => (thumb.frame = frame));
            } else {
                thumb.frame = frame;
            }
        }
    }

    // A list cell clips what falls outside of it, and the shadow does
    private unclipCell(control: UISegmentedControl) {
        const chain: UIView[] = [];
        let current = control.superview;
        while (current && chain.length < MAX_CELL_DEPTH) {
            chain.push(current);
            if (current instanceof UICollectionViewCell || current instanceof UITableViewCell) {
                chain.forEach((view) => (view.clipsToBounds = false));
                return;
            }
            current = current.superview;
        }
    }
}
