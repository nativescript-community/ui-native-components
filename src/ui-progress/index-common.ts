import { cssProperty } from '@nativescript-community/ui-core';
import { CoreTypes, CSSType, Color, CssProperty, Length, Progress as NSProgress, Property, Style, booleanConverter } from '@nativescript/core';

/**
 * The attributes of a `<progress>`: the JSX typings of the svelte 5 binding are built from this interface, so a
 * property is an element attribute when it is declared here. Merged into `ProgressBase` below.
 */
export interface ProgressProperties {
    progressColor: Color;
    progressBackgroundColor: Color;
    indeterminate: boolean;
    /** Android (Material 3 Expressive): a wavy indicator */
    wavy: boolean;
    busy: boolean;
}
export interface ProgressBase extends ProgressProperties {}

@CSSType('Progress')
export abstract class ProgressBase extends NSProgress {
    @cssProperty progressColor: Color;
    @cssProperty progressBackgroundColor: Color;
    /** Android: the gap between the indicator and the track, 4 when `wavy` */
    @cssProperty trackGap: CoreTypes.LengthType;
    public startAnimating() {
        this.busy = true;
    }
    public stopAnimating() {
        this.busy = false;
    }
}

export const progressColorProperty = new CssProperty<Style, Color>({
    cssName: 'progress-color',
    name: 'progressColor',
    equalityComparer: Color.equals,
    valueConverter: v => new Color(v)
});
export const progressBackgroundColorProperty = new CssProperty<Style, Color>({
    cssName: 'progress-background-color',
    name: 'progressBackgroundColor',
    equalityComparer: Color.equals,
    valueConverter: v => new Color(v)
});
export const busyProperty = new Property<ProgressBase, boolean>({
    name: 'busy',
    defaultValue: false,
    valueConverter: booleanConverter
});
export const indeterminateProperty = new Property<ProgressBase, boolean>({
    name: 'indeterminate',
    defaultValue: false,
    valueConverter: booleanConverter
});


export const trackCornerRadiusProperty = new CssProperty<Style, CoreTypes.LengthType>({
    name: 'trackCornerRadius',
    cssName: 'track-corner-radius',
    valueConverter: Length.parse
});
trackCornerRadiusProperty.register(Style);

export const trackGapProperty = new CssProperty<Style, CoreTypes.LengthType>({
    name: 'trackGap',
    cssName: 'track-gap',
    valueConverter: Length.parse
});
trackGapProperty.register(Style);

busyProperty.register(ProgressBase);
indeterminateProperty.register(ProgressBase);
progressColorProperty.register(Style);
progressBackgroundColorProperty.register(Style);

export const wavyProperty = new Property<ProgressBase, boolean>({
    name: 'wavy',
    defaultValue: false,
    valueConverter: booleanConverter
});
wavyProperty.register(ProgressBase);
