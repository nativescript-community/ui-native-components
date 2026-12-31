import { cssProperty } from '@nativescript-community/ui-core';
import { CSSType, Color, CssProperty, EventData, ImageSource, Switch as NSSwitch, Property, Style, booleanConverter } from '@nativescript/core';

/**
 * The attributes of a `<switch>`: the JSX typings of the svelte 5 binding are built from this interface, so a
 * property is an element attribute when it is declared here. Merged into `SwitchBase` below.
 */
export interface SwitchProperties {
    /** color of the track when the switch is on */
    onBackgroundColor: Color;
    /**
     * When true the switch never changes `checked` by itself: a tap or a drag fires `toggle` with the requested value, the native switch stays
     * where `checked` says, and the owner accepts by setting `checked`. Setting it back is not needed to refuse.
     * @default false
     */
    controlled: boolean;
    /** @platform android color of the track when on. The other states keep the Material look. */
    checkedTrackColor: Color;
    /** @platform android color of the track when off. */
    uncheckedTrackColor: Color;
    /** @platform android color of the outline of the track when on. */
    checkedTrackOutlineColor: Color;
    /** @platform android color of the outline of the track when off. */
    uncheckedTrackOutlineColor: Color;
    /** @platform android color of the thumb when on. */
    checkedThumbColor: Color;
    /** @platform android color of the thumb when off. */
    uncheckedThumbColor: Color;
    /** @platform android color of `thumbIcon`. */
    thumbIconColor: Color;
    /**
     * @platform android icon in the thumb, shown only while the switch is on (a thumb with an icon is the large one in every state, so none is set when off).
     * An `ImageSource`, or a resource (`res://name`) or file path.
     */
    thumbIcon: ImageSource | string;
}
export interface SwitchBase extends SwitchProperties {}

/** Data of the `toggle` event. */
export interface SwitchToggleEventData extends EventData {
    /** the state the person asked for. `checked` already has it unless the switch is `controlled`. */
    value: boolean;
}

@CSSType('Switch')
export abstract class SwitchBase extends NSSwitch {
    /** Fired when the person toggles the switch (tap, drag or accessibility action), never when `checked` is set from code. */
    public static toggleEvent = 'toggle';
    // @cssProperty progressColor: Color;
    // @cssProperty progressBackgroundColor: Color;
    // public indeterminate: boolean;
    // public busy: boolean;
    // public startAnimating() {
    //     this.busy = true;
    // }
    // public stopAnimating() {
    //     this.busy = false;
    // }
}
export const onBackgroundColorProperty = new Property<SwitchBase, Color>({
    name: 'onBackgroundColor',
    equalityComparer: Color.equals,
    valueConverter: v => new Color(v),
});
onBackgroundColorProperty.register(SwitchBase);

export const controlledProperty = new Property<SwitchBase, boolean>({
    name: 'controlled',
    defaultValue: false,
    valueConverter: booleanConverter
});
controlledProperty.register(SwitchBase);

function colorProperty(name: string) {
    const property = new Property<SwitchBase, Color>({
        name,
        equalityComparer: Color.equals,
        valueConverter: (value) => new Color(value)
    });
    property.register(SwitchBase);
    return property;
}
export const checkedTrackColorProperty = colorProperty('checkedTrackColor');
export const uncheckedTrackColorProperty = colorProperty('uncheckedTrackColor');
export const checkedTrackOutlineColorProperty = colorProperty('checkedTrackOutlineColor');
export const uncheckedTrackOutlineColorProperty = colorProperty('uncheckedTrackOutlineColor');
export const checkedThumbColorProperty = colorProperty('checkedThumbColor');
export const uncheckedThumbColorProperty = colorProperty('uncheckedThumbColor');
export const thumbIconColorProperty = colorProperty('thumbIconColor');

export const thumbIconProperty = new Property<SwitchBase, ImageSource | string>({ name: 'thumbIcon' });
thumbIconProperty.register(SwitchBase);
// export const progressColorProperty = new CssProperty<Style, Color>({
//     cssName: 'progress-color',
//     name: 'progressColor',
//     equalityComparer: Color.equals,
//     valueConverter: v => new Color(v)
// });
// export const progressBackgroundColorProperty = new CssProperty<Style, Color>({
//     cssName: 'progress-background-color',
//     name: 'progressBackgroundColor',
//     equalityComparer: Color.equals,
//     valueConverter: v => new Color(v)
// });
// export const busyProperty = new Property<ProgressBase, boolean>({
//     name: 'busy',
//     defaultValue: false,
//     valueConverter: booleanConverter
// });
// export const indeterminateProperty = new Property<ProgressBase, boolean>({
//     name: 'indeterminate',
//     defaultValue: false,
//     valueConverter: booleanConverter
// });
// busyProperty.register(ProgressBase);
// indeterminateProperty.register(ProgressBase);
// progressColorProperty.register(Style);
// progressBackgroundColorProperty.register(Style);
