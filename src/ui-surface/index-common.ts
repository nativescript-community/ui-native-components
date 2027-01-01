import { Color, Property } from '@nativescript/core';

/**
 * iOS 26 glass: `regular` or `clear`. Android: `regular` is the Material 3 surface container, `clear` a transparent surface with the outline only.
 */
export type SurfaceVariant = 'regular' | 'clear';

/**
 * The attributes of a `<uisurface>`: the JSX typings of the svelte bindings are built from this interface, so a
 * property is an element attribute when it is declared here. Merged into the `Surface` of each platform.
 */
export interface SurfaceProperties {
    /** `regular` (default) or `clear` */
    variant: SurfaceVariant;
    /** iOS: the glass reacts to touches. Android: ignored */
    interactive: boolean;
    /** iOS: tint of the glass. Android: ignored (use `background-color`) */
    tint: Color;
    /**
     * The height of the shadow, in dp. Android: the elevation of the surface (6 when not set, 0 for `clear`). iOS: no shadow when not set; the shadow is a layer of the glass view
     * (outside of its shape only, a layer shadow would show through the glass), so it moves and scales with the glass when it reacts to a touch.
     * In a list the cell is not clipped, or it would cut the shadow at its edge.
     */
    elevation: number;
}

/**
 * `Surface` is a layout (a GridLayout) for floating controls: toolbars, groups of action buttons, overlays on content.
 * The properties are declared per platform: iOS extends the core `LiquidGlass` layout, Android the core `GridLayout`.
 */
export const variantProperty = new Property<any, SurfaceVariant>({ name: 'variant', defaultValue: 'regular' });
/** iOS: the glass reacts to touches. Android: ignored */
export const interactiveProperty = new Property<any, boolean>({ name: 'interactive', defaultValue: false, valueConverter: (v: any) => v === true || v === 'true' });
/** iOS: tint of the glass. Android: ignored (use `background-color`) */
export const tintProperty = new Property<any, Color>({ name: 'tint', equalityComparer: Color.equals, valueConverter: (v) => new Color(v) });
/** The height of the shadow (dp). See `SurfaceProperties.elevation`. */
export const elevationProperty = new Property<any, number>({ name: 'elevation', valueConverter: (v: any) => (v === undefined || v === null ? undefined : Number(v)) });
