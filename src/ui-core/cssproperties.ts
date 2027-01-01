import { Color, CoreTypes, CssProperty, Style } from '@nativescript/core';

export const cssProperty = (target: Object, key: string | symbol) => {
    Object.defineProperty(target, key, {
        get() {
            return this.style[key];
        },
        set(newVal) {
            this.style[key] = newVal;
        },
        enumerable: true,
        configurable: true
    });
};
export const rippleColorProperty = new CssProperty<Style, Color>({
    name: 'rippleColor',
    cssName: 'ripple-color',
    equalityComparer: Color.equals,
    valueConverter: (v) => new Color(v)
});
rippleColorProperty.register(Style);
export const rippleColorAlphaProperty = new CssProperty<Style, number>({
    name: 'rippleColorAlpha',
    cssName: 'ripple-color-alpha',
    valueConverter: parseFloat
});
rippleColorAlphaProperty.register(Style);
export const elevationProperty = new CssProperty<Style, CoreTypes.LengthType>({
    name: 'elevation',
    cssName: 'elevation',

    valueConverter: parseFloat
});
elevationProperty.register(Style);
export const dynamicElevationOffsetProperty = new CssProperty<Style, CoreTypes.LengthType>({
    name: 'dynamicElevationOffset',
    cssName: 'dynamic-elevation-offset',

    valueConverter: parseFloat
});
dynamicElevationOffsetProperty.register(Style);

export const variantProperty = new CssProperty<Style, string>({
    name: 'variant',
    cssName: 'variant'
});
variantProperty.register(Style);

export const shapeProperty = new CssProperty<Style, string>({
    name: 'shape',
    cssName: 'shape'
});
shapeProperty.register(Style);

function colorConverter(value: string | Color) {
    return !value || value instanceof Color ? (value as Color) : new Color(value);
}
/** The track of a control (slider, segmented bar, tab bar...). */
export const trackColorProperty = new CssProperty<Style, Color>({
    name: 'trackColor',
    cssName: 'track-color',
    equalityComparer: Color.equals,
    valueConverter: colorConverter
});
trackColorProperty.register(Style);
/** The thumb of a control (slider, segmented bar...). */
export const thumbColorProperty = new CssProperty<Style, Color>({
    name: 'thumbColor',
    cssName: 'thumb-color',
    equalityComparer: Color.equals,
    valueConverter: colorConverter
});
thumbColorProperty.register(Style);
/** The indicator of the chosen item of a control (tab bar...). */
export const indicatorColorProperty = new CssProperty<Style, Color>({
    name: 'indicatorColor',
    cssName: 'indicator-color',
    equalityComparer: Color.equals,
    valueConverter: colorConverter
});
indicatorColorProperty.register(Style);
