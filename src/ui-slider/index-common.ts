import { CSSType, Color, Slider as NSSlider } from '@nativescript/core';
import { cssProperty } from '@nativescript-community/ui-core';

/**
 * The attributes of a `<slider>`: the JSX typings of the svelte 5 binding are built from this interface, so a
 * property is an element attribute when it is declared here. Merged into `SliderBase` below.
 */
export interface SliderProperties {
    trackBackgroundColor: Color;
    trackFillColor: Color;
    thumbColor: Color;
    stepSize: number;
}
export interface SliderBase extends SliderProperties {}

@CSSType('Slider')
export abstract class SliderBase extends NSSlider {
    @cssProperty trackBackgroundColor: Color;
    @cssProperty trackFillColor: Color;
    @cssProperty thumbColor: Color;
    @cssProperty stepSize: number;
}
