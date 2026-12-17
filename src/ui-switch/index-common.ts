import { cssProperty } from '@nativescript-community/ui-core';
import { CSSType, Color, CssProperty, Switch as NSSwitch, Property, Style, booleanConverter } from '@nativescript/core';

/**
 * The attributes of a `<switch>`: the JSX typings of the svelte 5 binding are built from this interface, so a
 * property is an element attribute when it is declared here. Merged into `SwitchBase` below.
 */
export interface SwitchProperties {
    /** color of the track when the switch is on */
    onBackgroundColor: Color;
}
export interface SwitchBase extends SwitchProperties {}

@CSSType('Switch')
export abstract class SwitchBase extends NSSwitch {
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
