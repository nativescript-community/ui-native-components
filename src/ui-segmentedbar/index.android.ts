import { createNativeFormattedText } from '@nativescript-community/ui-core/formatted-text';
import { inflateLayout } from '@nativescript-community/ui-core/android/utils';
import { Color, Utils, colorProperty } from '@nativescript/core';
import { itemsProperty, selectedBackgroundColorProperty, selectedIndexProperty, selectedTextColorProperty } from '@nativescript/core/ui/segmented-bar/segmented-bar-common';
import { SegmentedBarBase, SegmentedBarItem, apportionsSegmentWidthsByContentProperty } from './index-common';

export { SegmentedBarItem };

type ToggleGroup = com.google.android.material.button.MaterialButtonToggleGroup & { listener: com.google.android.material.button.MaterialButtonToggleGroup.OnButtonCheckedListener };

// Material 3 segmented buttons are 40dp high
const SEGMENT_HEIGHT = 40;

// android.R.attr.state_checked: the R classes are not in the metadata of the apps
const STATE_CHECKED = 16842912;

function toColor(value: string | Color) {
    return value instanceof Color ? value : new Color(value);
}

function createCheckedColorStateList(checked: string | Color, unchecked: string | Color) {
    const checkedState = Array.create('int', 1);
    checkedState[0] = STATE_CHECKED;
    const states = Array.create('[I', 2);
    states[0] = checkedState;
    states[1] = Array.create('int', 0);
    const colors = Array.create('int', 2);
    colors[0] = toColor(checked).android;
    colors[1] = toColor(unchecked).android;
    return new android.content.res.ColorStateList(states, colors);
}

/**
 * Android: Material 3 segmented buttons (MaterialButtonToggleGroup with outlined buttons).
 */
export class SegmentedBar extends SegmentedBarBase {
    declare nativeViewProtected: ToggleGroup;
    items: SegmentedBarItem[];
    apportionsSegmentWidthsByContent: boolean;
    expressive: boolean;

    private fillTint: android.content.res.ColorStateList;
    private textTint: android.content.res.ColorStateList;
    private layoutListener: android.view.View.OnLayoutChangeListener;
    private restoreColorsRunnable: java.lang.Runnable;

    public createNativeView() {
        // the expressive group takes its shapes, its spacing and its animation from its style
        return this.expressive ? (inflateLayout(this._context, 'ns_ui_segmented_group_expressive') as ToggleGroup) : new com.google.android.material.button.MaterialButtonToggleGroup(this._context);
    }

    public initNativeView(): void {
        super.initNativeView();
        const nativeView = this.nativeViewProtected;
        nativeView.setSingleSelection(true);
        nativeView.setSelectionRequired(true);
        // the segments keep the same height whatever their text
        nativeView.setBaselineAligned(false);
        const owner = new WeakRef(this);
        // the group recolors its buttons while it animates a change and when it ends (Material 1.13+, seen in the expressive style): the colors are
        // applied again after each checked change and on each layout of a button, which the size animation triggers until its last frame
        this.restoreColorsRunnable = new java.lang.Runnable({
            run() {
                owner.get()?.applyColorsToButtons();
            }
        });
        this.layoutListener = new android.view.View.OnLayoutChangeListener({
            onLayoutChange(view) {
                owner.get()?.applyColors(view as com.google.android.material.button.MaterialButton, false);
            }
        });
        const listener = new com.google.android.material.button.MaterialButtonToggleGroup.OnButtonCheckedListener({
            onButtonChecked(group, checkedId, isChecked) {
                const _owner = owner.get();
                if (!_owner) {
                    return;
                }
                if (isChecked) {
                    const newIndex = group.indexOfChild(group.findViewById(checkedId));
                    if (newIndex !== _owner.selectedIndex) {
                        _owner.selectedIndex = newIndex;
                    }
                }
                _owner.applyColorsToButtons();
                // after what the group does once all its listeners are called
                group.post(_owner.restoreColorsRunnable);
            }
        });
        nativeView.addOnButtonCheckedListener(listener);
        nativeView.listener = listener;
    }

    public disposeNativeView() {
        const nativeView = this.nativeViewProtected;
        if (nativeView?.listener) {
            nativeView.removeOnButtonCheckedListener(nativeView.listener);
            nativeView.listener = null;
        }
        if (this.restoreColorsRunnable) {
            nativeView?.removeCallbacks(this.restoreColorsRunnable);
        }
        this.restoreColorsRunnable = null;
        this.layoutListener = null;
        super.disposeNativeView();
    }

    private applyItem(button: com.google.android.material.button.MaterialButton, item: SegmentedBarItem) {
        const formatted = item.formattedText;
        if (formatted && !item.textOwner.fontSize) {
            // spans without size: the size of the Material button text
            item.textOwner.fontSize = 14;
        }
        const title = formatted ? formatted.toString() : item.title;
        button.setText(formatted ? createNativeFormattedText(formatted, item.textOwner) || title : title || '');
        const image = item.image?.android as android.graphics.Bitmap;
        if (image) {
            button.setIcon(new android.graphics.drawable.BitmapDrawable(Utils.android.getApplicationContext().getResources(), image));
            button.setIconGravity(com.google.android.material.button.MaterialButton.ICON_GRAVITY_TEXT_START);
            button.setIconPadding(title ? Utils.layout.toDevicePixels(8) : 0);
        } else {
            button.setIcon(null);
        }
        button.setContentDescription(item.accessibilityLabel || null);
    }

    updateItem(item: SegmentedBarItem) {
        const index = this.items?.indexOf(item) ?? -1;
        const button = index >= 0 ? (this.nativeViewProtected?.getChildAt(index) as com.google.android.material.button.MaterialButton) : null;
        if (button) {
            this.applyItem(button, item);
            button.setLayoutParams(this.createLayoutParams(item));
        }
    }

    private createLayoutParams(item: SegmentedBarItem) {
        const height = Utils.layout.toDevicePixels(SEGMENT_HEIGHT);
        if (item.width > 0) {
            return new android.widget.LinearLayout.LayoutParams(Utils.layout.toDevicePixels(item.width), height);
        }
        // by content a segment is never narrower than its text, otherwise all the segments get an equal share.
        // The weight shares the extra width of a stretched group
        const width = this.apportionsSegmentWidthsByContent ? android.view.ViewGroup.LayoutParams.WRAP_CONTENT : 0;
        return new android.widget.LinearLayout.LayoutParams(width, height, 1);
    }

    [apportionsSegmentWidthsByContentProperty.setNative](value: boolean) {
        const nativeView = this.nativeViewProtected;
        // equal segments are as wide as the widest, like UISegmentedControl
        nativeView.setMeasureWithLargestChildEnabled(!value);
        this.items?.forEach((item, index) => nativeView.getChildAt(index)?.setLayoutParams(this.createLayoutParams(item)));
    }

    private insertItem(item: SegmentedBarItem) {
        // the R classes are not in the metadata of the apps: the attribute is found by name
        const style = this._context.getResources().getIdentifier('materialButtonOutlinedStyle', 'attr', this._context.getPackageName());
        const button = this.expressive
            ? (inflateLayout(this._context, 'ns_ui_segmented_button_expressive') as com.google.android.material.button.MaterialButton)
            : new com.google.android.material.button.MaterialButton(this._context, null, style);
        const height = Utils.layout.toDevicePixels(SEGMENT_HEIGHT);
        // no touch target insets
        button.setInsetTop(0);
        button.setInsetBottom(0);
        button.setMinHeight(height);
        button.setMinimumHeight(height);
        this.applyItem(button, item);
        button.addOnLayoutChangeListener(this.layoutListener);
        this.nativeViewProtected.addView(button, this.createLayoutParams(item));
        this.applyColors(button);
    }

    // the chosen segment uses the selected colors, the others the plain ones, each falling back to the other when it is the only one set
    private updateTints() {
        const fill = this.backgroundColor;
        const selectedFill = this.selectedBackgroundColor;
        this.fillTint = fill || selectedFill ? createCheckedColorStateList(selectedFill || fill, fill || selectedFill) : null;
        const text = this.color;
        const selectedText = this.selectedTextColor;
        this.textTint = text || selectedText ? createCheckedColorStateList(selectedText || text, text || selectedText) : null;
    }

    // `force`: the tint is given again even when the button still has the same list, a color set on its drawable in the meantime is replaced
    private applyColors(button: com.google.android.material.button.MaterialButton, force = true) {
        if (this.fillTint && (force || !this.fillTint.equals(button.getBackgroundTintList()))) {
            // the button ignores a list it already holds
            force && button.setBackgroundTintList(null);
            button.setBackgroundTintList(this.fillTint);
        }
        if (this.textTint && (force || !this.textTint.equals(button.getTextColors()))) {
            button.setTextColor(this.textTint);
        }
    }

    private applyColorsToButtons() {
        const nativeView = this.nativeViewProtected;
        if (!nativeView) {
            return;
        }
        for (let index = 0; index < nativeView.getChildCount(); index++) {
            this.applyColors(nativeView.getChildAt(index) as com.google.android.material.button.MaterialButton);
        }
    }

    private updateColors() {
        this.updateTints();
        this.applyColorsToButtons();
    }

    // the background color is the fill of the segments: the group itself stays transparent
    _redrawNativeBackground() {
        this.updateColors();
    }
    [colorProperty.setNative]() {
        this.updateColors();
    }
    [selectedBackgroundColorProperty.setNative]() {
        this.updateColors();
    }
    [selectedTextColorProperty.setNative]() {
        this.updateColors();
    }

    [selectedIndexProperty.getDefault](): number {
        return -1;
    }
    private checkButton(index: number) {
        const button = index >= 0 ? this.nativeViewProtected.getChildAt(index) : null;
        if (button) {
            this.nativeViewProtected.check(button.getId());
        } else {
            this.nativeViewProtected.clearChecked();
        }
    }
    [selectedIndexProperty.setNative](value: number) {
        this.checkButton(value);
    }

    [itemsProperty.getDefault](): SegmentedBarItem[] {
        return null;
    }
    [itemsProperty.setNative](value: SegmentedBarItem[]) {
        this.nativeViewProtected.removeAllViews();
        this.updateTints();
        value?.forEach((item) => this.insertItem(item));
        selectedIndexProperty.coerce(this);
        // new buttons have none checked, and coercing does not set again a value that did not change
        this.checkButton(this.selectedIndex);
    }
}
