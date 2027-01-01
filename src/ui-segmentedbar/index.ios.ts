import { cssProperty, elevationProperty, thumbColorProperty, trackColorProperty } from '@nativescript-community/ui-core';
import { ElevationShadow } from '@nativescript-community/ui-core/elevation-shadow';
import { createNativeFormattedText, renderAttributedStringToImage } from '@nativescript-community/ui-core/formatted-text';
import { Color, SegmentedBar as CoreSegmentedBar } from '@nativescript/core';
import { itemsProperty, selectedIndexProperty } from '@nativescript/core/ui/segmented-bar/segmented-bar-common';
import { SegmentedBarItem, apportionsSegmentWidthsByContentProperty } from './index-common';

export { SegmentedBarItem };

const SHADOW_LAYER = 'ui-segmentedbar.shadow';
const TRACK_TAG = 7301;
const THUMB_TAG = 7302;
// the thumb is inset from the track
const THUMB_INSET = 2;
const TRACK_OPACITY = 0.85;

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
    @cssProperty elevation: number;
    @cssProperty trackColor: Color;
    @cssProperty thumbColor: Color;
    // The shadow is a layer of the parent under the bar, cut by the shape of the bar: a shadow of the control itself would show through its glass
    private readonly shadow = new ElevationShadow(SHADOW_LAYER);
    private pillsKey = '';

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
        this.layoutPills();
    }

    [elevationProperty.setNative]() {
        this.updateShadow();
    }

    [trackColorProperty.setNative]() {
        this.updatePill(TRACK_TAG, this.trackColor, 1);
    }

    [thumbColorProperty.setNative]() {
        this.updatePill(THUMB_TAG, this.thumbColor, 2);
    }

    onLayout(left: number, top: number, right: number, bottom: number) {
        super.onLayout(left, top, right, bottom);
        this.updateShadow();
        this.layoutPills();
    }

    disposeNativeView() {
        this.shadow.remove();
        super.disposeNativeView();
    }

    private updateShadow() {
        const control = this.ios as UISegmentedControl;
        const host = control?.superview?.layer;
        if (host) {
            this.shadow.update(host, control.frame, this.elevation, control.layer);
        }
    }

    private updatePill(tag: number, color: Color, index: number) {
        const control = this.ios as UISegmentedControl;
        let pill = control?.viewWithTag(tag);
        if (!color) {
            pill?.removeFromSuperview();
            return;
        }
        if (!pill) {
            pill = UIView.new();
            pill.tag = tag;
            pill.userInteractionEnabled = false;
            control.insertSubviewAtIndex(pill, index);
            this.pillsKey = '';
        }
        pill.backgroundColor = color.ios;
        this.layoutPills();
    }

    // the track covers the bar, the thumb follows the chosen segment (animated once it has a place)
    private layoutPills() {
        const control = this.ios as UISegmentedControl;
        if (!control) {
            return;
        }
        const { height, width } = control.bounds.size;
        const key = `${width},${height},${control.selectedSegmentIndex},${control.numberOfSegments}`;
        if (key === this.pillsKey) {
            return;
        }
        this.pillsKey = key;
        const track = control.viewWithTag(TRACK_TAG);
        if (track) {
            track.frame = control.bounds;
            track.layer.cornerRadius = height / 2;
            track.alpha = TRACK_OPACITY;
        }
        const thumb = control.viewWithTag(THUMB_TAG);
        if (thumb && control.numberOfSegments > 0 && control.selectedSegmentIndex >= 0) {
            const segmentWidth = width / control.numberOfSegments;
            const frame = CGRectMake(control.selectedSegmentIndex * segmentWidth + THUMB_INSET, THUMB_INSET, segmentWidth - 2 * THUMB_INSET, height - 2 * THUMB_INSET);
            thumb.layer.cornerRadius = (height - 2 * THUMB_INSET) / 2;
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
}
