import { Color, CssProperty, Style, booleanConverter } from '@nativescript/core';
export function colorConverter(v: string | Color): Color {
    if (!v || v instanceof Color) {
        return v as Color;
    }
    return new Color(v);
}

// shared by the controls that have a thumb
export { thumbColorProperty } from '@nativescript-community/ui-core/cssproperties';

export const trackBackgroundColorProperty = new CssProperty<Style, Color>({
    name: 'trackBackgroundColor',
    cssName: 'track-background-color',
    equalityComparer: Color.equals,
    valueConverter: colorConverter
});
trackBackgroundColorProperty.register(Style);

export const trackFillColorProperty = new CssProperty<Style, Color>({
    cssName: 'track-fill-color',
    name: 'trackFillColor',
    equalityComparer: Color.equals,
    valueConverter: colorConverter
});
trackFillColorProperty.register(Style);
export const thumbHollowAtStartProperty = new CssProperty<Style, boolean>({
    cssName: 'thumb-hollow-at-start',
    name: 'thumbHollowAtStart',
    valueConverter: booleanConverter
});
thumbHollowAtStartProperty.register(Style);

export const stepSizeProperty = new CssProperty<Style, number>({
    name: 'stepSize',
    cssName: 'step-size',
    defaultValue: 0,
    valueConverter: parseFloat
});
stepSizeProperty.register(Style);
