import { CSSType, Color, CssProperty, Property, Style, View, booleanConverter } from '@nativescript/core';

/**
 * The attributes of a `<checkbox>`: the JSX typings of the svelte 5 binding are built from this interface, so a
 * property is an element attribute when it is declared here. Merged into `CheckBoxBase` below.
 */
export interface CheckBoxProperties {
    /** label next to the box */
    text: string;
    /** the box is checked. The `checkedChange` event is raised when the user toggles it */
    checked: boolean;
    /** the third state (a minus), for a parent checkbox of a partially checked group. A tap clears it */
    indeterminate: boolean;
    /** color of the box when it is checked, the accent color by default */
    checkedColor: Color;
}
export interface CheckBoxBase extends CheckBoxProperties {}

/**
 * A checkbox with a label and an indeterminate state.
 * Android uses the Material 3 MaterialCheckBox. iOS has no checkbox on the iPhone: a toggle button with SF Symbols, as in the HIG lists.
 */
@CSSType('CheckBox')
export abstract class CheckBoxBase extends View {
    public static checkedChangeEvent = 'checkedChange';

    get checkedColor(): Color {
        return (this.style as any).checkedColor;
    }
    set checkedColor(value: Color) {
        (this.style as any).checkedColor = value;
    }
}

export const textProperty = new Property<CheckBoxBase, string>({ name: 'text', defaultValue: '' });
textProperty.register(CheckBoxBase);
export const checkedProperty = new Property<CheckBoxBase, boolean>({ name: 'checked', defaultValue: false, valueConverter: booleanConverter });
checkedProperty.register(CheckBoxBase);
export const indeterminateProperty = new Property<CheckBoxBase, boolean>({ name: 'indeterminate', defaultValue: false, valueConverter: booleanConverter });
indeterminateProperty.register(CheckBoxBase);

/** color of the box when it is checked */
export const checkedColorProperty = new CssProperty<Style, Color>({
    name: 'checkedColor',
    cssName: 'checked-color',
    equalityComparer: Color.equals,
    valueConverter: (v) => new Color(v)
});
checkedColorProperty.register(Style);
