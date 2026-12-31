import { Background, Color, ImageSource, Switch as NSSwitch, Utils, backgroundInternalProperty, colorProperty } from '@nativescript/core';
import { checkedProperty } from '@nativescript/core/ui/switch';
import { applyBorderBackground } from '@nativescript-community/ui-core/border-background';

import {
    SwitchBase,
    SwitchToggleEventData,
    checkedThumbColorProperty,
    checkedTrackColorProperty,
    checkedTrackOutlineColorProperty,
    controlledProperty,
    onBackgroundColorProperty,
    thumbIconColorProperty,
    thumbIconProperty,
    uncheckedThumbColorProperty,
    uncheckedTrackColorProperty,
    uncheckedTrackOutlineColorProperty
} from './index-common';
import { getColorStateList } from '@nativescript-community/ui-core/android/utils';

function intArray(values: number[]) {
    const result = Array.create('int', values.length);
    values.forEach((value, index) => (result[index] = value));
    return result;
}

/**
 * Tint list that sets the checked and unchecked colors and keeps `defaults` for a missing color and for the disabled states.
 */
function stateColors(defaults: android.content.res.ColorStateList, checked: Color, unchecked: Color) {
    const enabled = android.R.attr.state_enabled;
    const on = android.R.attr.state_checked;
    const fallback = defaults ? defaults.getDefaultColor() : 0;
    const defaultFor = (states: number[]) => (defaults ? defaults.getColorForState(intArray(states), fallback) : fallback);
    const rows: { states: number[]; color: number }[] = [
        { states: [-enabled, on], color: defaultFor([on]) },
        { states: [-enabled], color: defaultFor([]) },
        { states: [on], color: checked ? checked.android : defaultFor([enabled, on]) },
        { states: [], color: unchecked ? unchecked.android : defaultFor([enabled]) }
    ];
    const states = Array.create('[I', rows.length);
    const colors = Array.create('int', rows.length);
    rows.forEach((row, index) => {
        states[index] = intArray(row.states);
        colors[index] = row.color;
    });
    return new android.content.res.ColorStateList(states, colors);
}

export class Switch extends SwitchBase {
    nativeViewProtected: com.google.android.material.materialswitch.MaterialSwitch;
    private settingChecked = false;
    private defaultTrackTint: android.content.res.ColorStateList;
    private defaultTrackOutlineTint: android.content.res.ColorStateList;
    private defaultThumbTint: android.content.res.ColorStateList;
    private defaultThumbIconTint: android.content.res.ColorStateList;
    private thumbIconDrawable: android.graphics.drawable.Drawable;

    createNativeView() {
        return new com.google.android.material.materialswitch.MaterialSwitch(this._context);
    }

    initNativeView() {
        super.initNativeView();
        const nativeView = this.nativeViewProtected;
        this.defaultTrackTint = nativeView.getTrackTintList();
        this.defaultTrackOutlineTint = nativeView.getTrackDecorationTintList();
        this.defaultThumbTint = nativeView.getThumbTintList();
        this.defaultThumbIconTint = nativeView.getThumbIconTintList();
        // replaces the listener of the core Switch, which always writes the tapped state into `checked`; `controlled` has to decide first
        const owner = new WeakRef(this);
        const listener = new android.widget.CompoundButton.OnCheckedChangeListener({
            onCheckedChanged: (_button, isChecked) => owner.get()?.onNativeChecked(isChecked)
        });
        nativeView.setOnCheckedChangeListener(listener);
        // the core Switch releases the listener it finds there when it disposes the view
        (nativeView as any).listener = listener;
    }

    disposeNativeView() {
        this.nativeViewProtected?.setOnCheckedChangeListener(null);
        this.thumbIconDrawable = null;
        super.disposeNativeView();
    }

    private onNativeChecked(isChecked: boolean) {
        if (this.settingChecked) {
            this.updateThumbIcon();
            return;
        }
        if (this.controlled) {
            // the nested call changes the state without another callback: the thumb never moves, `checked` is the owner's to set
            this.settingChecked = true;
            try {
                this.nativeViewProtected.setChecked(!!this.checked);
            } finally {
                this.settingChecked = false;
            }
        } else {
            checkedProperty.nativeValueChange(this, isChecked);
            this.updateThumbIcon();
        }
        this.notify<SwitchToggleEventData>({ eventName: SwitchBase.toggleEvent, object: this, value: isChecked });
    }

    [checkedProperty.setNative](value: boolean) {
        this.settingChecked = true;
        try {
            this.nativeViewProtected.setChecked(value);
        } finally {
            this.settingChecked = false;
        }
        this.updateThumbIcon();
    }

    // the core Switch paints the inherited text color on the thumb as a color filter, and a drawable draws its filter before its tint
    [colorProperty.setNative](value: Color | number) {
        (NSSwitch.prototype as any)[colorProperty.setNative].call(this, value);
        if (
            this.checkedThumbColor ||
            this.uncheckedThumbColor ||
            this.checkedTrackColor ||
            this.uncheckedTrackColor ||
            this.checkedTrackOutlineColor ||
            this.uncheckedTrackOutlineColor ||
            this.thumbIconColor ||
            this.thumbIcon
        ) {
            this.clearColorFilters();
        }
    }

    [onBackgroundColorProperty.setNative](color: Color) {
        if (this.checkedTrackColor || this.uncheckedTrackColor) {
            this.applyTrackTint();
            return;
        }
        this.nativeViewProtected.setTrackTintList(color ? getColorStateList(color.android) : null);
    }

    [backgroundInternalProperty.setNative](value: Background) {
        applyBorderBackground(this, value);
    }

    [controlledProperty.setNative](_value: boolean) {
        // read on every toggle
    }

    [checkedTrackColorProperty.setNative](_value: Color) {
        this.applyTrackTint();
    }
    [uncheckedTrackColorProperty.setNative](_value: Color) {
        this.applyTrackTint();
    }
    [checkedTrackOutlineColorProperty.setNative](_value: Color) {
        this.applyTrackOutlineTint();
    }
    [uncheckedTrackOutlineColorProperty.setNative](_value: Color) {
        this.applyTrackOutlineTint();
    }
    [checkedThumbColorProperty.setNative](_value: Color) {
        this.applyThumbTint();
    }
    [uncheckedThumbColorProperty.setNative](_value: Color) {
        this.applyThumbTint();
    }
    [thumbIconColorProperty.setNative](value: Color) {
        this.nativeViewProtected.setThumbIconTintList(value ? android.content.res.ColorStateList.valueOf(value.android) : this.defaultThumbIconTint);
        this.clearColorFilters();
    }
    [thumbIconProperty.setNative](value: ImageSource | string) {
        const source = typeof value === 'string' ? ImageSource.fromFileOrResourceSync(value) : value;
        const bitmap = source?.android;
        this.thumbIconDrawable = bitmap ? new android.graphics.drawable.BitmapDrawable(Utils.android.getApplicationContext().getResources(), bitmap) : null;
        this.updateThumbIcon();
    }

    private applyTrackTint() {
        const color = this.onBackgroundColor ? getColorStateList(this.onBackgroundColor.android) : this.defaultTrackTint;
        this.nativeViewProtected.setTrackTintList(this.checkedTrackColor || this.uncheckedTrackColor ? stateColors(this.defaultTrackTint, this.checkedTrackColor, this.uncheckedTrackColor) : color);
        this.clearColorFilters();
    }

    private applyTrackOutlineTint() {
        this.nativeViewProtected.setTrackDecorationTintList(
            this.checkedTrackOutlineColor || this.uncheckedTrackOutlineColor
                ? stateColors(this.defaultTrackOutlineTint, this.checkedTrackOutlineColor, this.uncheckedTrackOutlineColor)
                : this.defaultTrackOutlineTint
        );
        this.clearColorFilters();
    }

    private applyThumbTint() {
        this.nativeViewProtected.setThumbTintList(
            this.checkedThumbColor || this.uncheckedThumbColor ? stateColors(this.defaultThumbTint, this.checkedThumbColor, this.uncheckedThumbColor) : this.defaultThumbTint
        );
        this.clearColorFilters();
    }

    private updateThumbIcon() {
        const nativeView = this.nativeViewProtected;
        if (nativeView) {
            nativeView.setThumbIconDrawable(nativeView.isChecked() ? this.thumbIconDrawable : null);
            this.clearColorFilters();
        }
    }

    private clearColorFilters() {
        const nativeView = this.nativeViewProtected;
        nativeView?.getThumbDrawable()?.clearColorFilter();
        nativeView?.getTrackDrawable()?.clearColorFilter();
    }
}
