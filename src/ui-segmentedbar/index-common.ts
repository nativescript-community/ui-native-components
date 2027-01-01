import { renderFormattedTextToImageSource } from '@nativescript-community/ui-core/formatted-text';
import { Color, FormattedString, ImageSource, Label, Property, Span, Utils, booleanConverter } from '@nativescript/core';
import { SegmentedBarBase, SegmentedBarItemBase } from '@nativescript/core/ui/segmented-bar/segmented-bar-common';

export { SegmentedBarBase, SegmentedBarItemBase };

/**
 * The attributes of a `<segmentedbar>` added to the core ones: the JSX typings of the svelte 5 binding are built from this
 * interface, so a property is an element attribute when it is declared here.
 */
export interface SegmentedBarProperties {
    /**
     * Whether a segment is as wide as its content, or all the segments are as wide as the widest one.
     * An explicit `width` of the bar or of a segment changes the result: the extra width of the bar is shared between the segments.
     * @default true
     */
    apportionsSegmentWidthsByContent: boolean;
    /**
     * Android: a Material 3 Expressive connected button group (Material 1.13+): tonal buttons 2dp apart, the checked one fully round and the others with small inner corners, animated by the group.
     * Read when the native view is created. No effect on iOS.
     * @default false
     */
    expressive: boolean;
    /**
     * iOS: the height of the shadow of the bar, in dp. The shadow is a layer of the parent under the bar, cut by the shape of the bar so that it does not show through the glass.
     * No effect on Android (a `MaterialButtonToggleGroup` has no elevation of its own).
     * @platform ios
     */
    elevation: number;
    /**
     * iOS 26: the color under the glass of the bar. The system control draws a translucent glass that shows what is behind the bar.
     * @platform ios
     */
    trackColor: Color;
    /**
     * iOS 26: the color of the raised pill under the glass of the chosen segment.
     * @platform ios
     */
    thumbColor: Color;
}

/**
 * The attributes of a `<segmentedbaritem>` added to the core ones. Merged into `SegmentedBarItem` below.
 */
export interface SegmentedBarItemProperties {
    /** Title of the segment. */
    title: string;
    /**
     * Icon of the segment: file, resource, url, `sys://` (SF Symbol, iOS) or `font://` (font icon) path, an ImageSource, or a FormattedString (spans drawn into an icon).
     * On iOS a segment shows either the title or the icon (the title wins).
     */
    src: string | ImageSource | FormattedString;
    /**
     * Width of the segment in device independent pixels. A segment is as wide as its content when not set, and a stretched bar shares the extra width.
     * A text wider than the segment is truncated.
     * @default 0 (automatic)
     */
    width: number;
    /**
     * Rich text (spans) of the segment, it wins over the title.
     * `@nativescript-community/text` is used when installed (optional).
     * On iOS the spans are drawn into an image (UISegmentedControl only shows plain titles).
     */
    formattedText: FormattedString;
    /**
     * What a screen reader says for the segment, instead of its title. An icon only segment needs one.
     * Android: the content description of the segment button. iOS: the accessibility label of the icon image (only an icon segment is concerned, a title segment reads its title).
     */
    accessibilityLabel: string;
}
export interface SegmentedBarItem extends SegmentedBarItemProperties {}

/**
 * Segment of the bar: a title and/or an icon.
 * `src` is a file, resource, url, `sys://` (SF Symbol, iOS) or `font://` (font icon, uses the font of the item) path, or an ImageSource.
 */
export class SegmentedBarItem extends SegmentedBarItemBase {
    /**
     * @internal true for the icons drawn from spans: they keep their colors
     */
    imageIsOriginal = false;
    /**
     * @internal loaded icon, always a white (template) image for the font icons
     */
    image: ImageSource;

    private mLabel: Label;
    /**
     * Label used to create the native rich text (spans) of the item and as the owner of the formattedText.
     * @internal
     */
    get textOwner(): Label {
        if (!this.mLabel) {
            this.mLabel = new Label();
        }
        return this.mLabel;
    }

    /**
     * Rich text (spans) of the segment, it wins over the title.
     * Uses `@nativescript-community/text` when it is installed.
     * On iOS the text is drawn as an image (the native control only shows plain titles), so the colors are the ones of the spans.
     */
    get formattedText(): FormattedString {
        return this.mLabel?.formattedText;
    }
    set formattedText(value: FormattedString) {
        this.textOwner.formattedText = value;
        this._update();
    }

    _addChildFromBuilder(name: string, value: any) {
        if (value instanceof Span) {
            if (!this.formattedText) {
                this.formattedText = new FormattedString();
            }
            this.formattedText.spans.push(value);
            this._update();
        } else if (value instanceof FormattedString) {
            this.formattedText = value;
        }
    }

    async loadImage(value: string | ImageSource | FormattedString) {
        let source: ImageSource;
        this.imageIsOriginal = false;
        if (value instanceof FormattedString) {
            // an icon drawn from spans (font icons, emojis...)
            source = renderFormattedTextToImageSource(value, this.textOwner);
            this.imageIsOriginal = true;
        } else if (typeof value === 'string') {
            value = value.trim();
            if (Utils.isFontIconURI(value)) {
                source = ImageSource.fromFontIconCodeSync(value.split('//')[1], this.style.fontInternal, new Color('white'));
            } else if (value.indexOf(Utils.SYSTEM_PREFIX) === 0) {
                source = await ImageSource.fromSystemImage(value.slice(Utils.SYSTEM_PREFIX.length));
            } else if (Utils.isFileOrResourcePath(value)) {
                source = value.indexOf(Utils.RESOURCE_PREFIX) === 0 ? await ImageSource.fromResource(value.slice(Utils.RESOURCE_PREFIX.length)) : await ImageSource.fromFile(value);
            } else {
                source = await ImageSource.fromUrl(value);
            }
            if (this.src !== value) {
                // changed while loading
                return;
            }
        } else {
            source = value;
        }
        this.image = source;
        this._update();
    }

    _update() {
        (this.parent as any)?.updateItem?.(this);
    }
}

export const srcProperty = new Property<SegmentedBarItem, string | ImageSource | FormattedString>({
    name: 'src',
    valueChanged: (target, oldValue, newValue) => {
        if (newValue) {
            target.loadImage(newValue);
        } else {
            target.image = null;
            target._update();
        }
    }
});
srcProperty.register(SegmentedBarItem);

export const widthProperty = new Property<SegmentedBarItem, number>({
    name: 'width',
    valueConverter: parseFloat,
    valueChanged: (target) => target._update()
});
widthProperty.register(SegmentedBarItem);

export const accessibilityLabelProperty = new Property<SegmentedBarItem, string>({
    name: 'accessibilityLabel',
    valueChanged: (target) => target._update()
});
accessibilityLabelProperty.register(SegmentedBarItem);

export const apportionsSegmentWidthsByContentProperty = new Property<SegmentedBarBase, boolean>({
    name: 'apportionsSegmentWidthsByContent',
    defaultValue: true,
    valueConverter: booleanConverter
});
apportionsSegmentWidthsByContentProperty.register(SegmentedBarBase);

export const expressiveProperty = new Property<SegmentedBarBase, boolean>({
    name: 'expressive',
    defaultValue: false,
    valueConverter: booleanConverter
});
expressiveProperty.register(SegmentedBarBase);

/** iOS: the height of the shadow of the bar (dp). See `SegmentedBarProperties.elevation`. */
export const elevationProperty = new Property<SegmentedBarBase, number>({ name: 'elevation', valueConverter: (value: any) => (value === undefined || value === null ? undefined : Number(value)) });
elevationProperty.register(SegmentedBarBase);

/** iOS: the color under the glass of the bar. */
export const trackColorProperty = new Property<SegmentedBarBase, Color>({
    name: 'trackColor',
    equalityComparer: Color.equals,
    valueConverter: (value: any) => (value instanceof Color ? value : new Color(value))
});
trackColorProperty.register(SegmentedBarBase);

/** iOS: the color of the pill under the glass of the chosen segment. */
export const thumbColorProperty = new Property<SegmentedBarBase, Color>({
    name: 'thumbColor',
    equalityComparer: Color.equals,
    valueConverter: (value: any) => (value instanceof Color ? value : new Color(value))
});
thumbColorProperty.register(SegmentedBarBase);
