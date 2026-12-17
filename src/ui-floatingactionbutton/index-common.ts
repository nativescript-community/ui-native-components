import { Button, CSSType, Color, ImageAsset, ImageSource, Property, Utils, View } from '@nativescript/core';
import { ButtonVariant } from '@nativescript-community/ui-core/button-variant';
import { cssProperty } from '@nativescript-community/ui-core';
import { observeScrollDirection } from '@nativescript-community/ui-core/scroll-hide';
import { textProperty } from '@nativescript/core/ui/text-base';

export const imageSourceProperty = new Property<FloatingActionButtonBase, ImageSource>({ name: 'imageSource' });

export const srcProperty = new Property<FloatingActionButtonBase, any>({
    name: 'src'
});

export const sizeProperty = new Property<FloatingActionButtonBase, string>({
    name: 'size',
    affectsLayout: true
});

export const expandedProperty = new Property<FloatingActionButtonBase, boolean>({
    name: 'expanded',
    affectsLayout: true
});

export const hideOnScrollProperty = new Property<FloatingActionButtonBase, View>({
    name: 'hideOnScroll',
    valueChanged: (target, oldValue, newValue) => target.observeScroll(newValue)
});

export const shrinkOnScrollProperty = new Property<FloatingActionButtonBase, View>({
    name: 'shrinkOnScroll',
    valueChanged: (target, oldValue, newValue) => target.observeShrinkScroll(newValue)
});

/**
 * The attributes of a `<uifloatingactionbutton>`: the JSX typings of the svelte bindings are built from this interface, so a
 * property is an element attribute when it is declared here. Merged into `FloatingActionButtonBase` below.
 */
export interface FloatingActionButtonProperties {
    color: Color;
    /**
     * Gets or sets the variant of the button. Read once when the native view is created.
     * Defaults to a prominent button: `prominentGlass` (Liquid Glass) on iOS 26+, filled before.
     * Ignored on Android (Material ExtendedFloatingActionButton).
     * @default 'prominentGlass'
     */
    variant: ButtonVariant;
    size: 'mini' | 'auto' | 'normal';
    expanded: boolean;
    /** the scrolling view (collectionview, scrollview...): the button hides when the content scrolls down and shows when it scrolls up */
    hideOnScroll: View;
    /** the scrolling view: an extended button collapses to its icon when the content scrolls down and extends when it scrolls up or reaches the top */
    shrinkOnScroll: View;
    imageSource: ImageSource;
    src: string | ImageSource;
    /**
     * Gets or sets the shape of the button: the key of a shape created with `themer.createShape`.
     * @platform android
     */
    shape: string;
}
export interface FloatingActionButtonBase extends FloatingActionButtonProperties {}

@CSSType('FloatingActionButton')
export abstract class FloatingActionButtonBase extends Button {
    constructor() {
        super();
        // we need to set the default through css or user would not be able to overload it through css...
        this.style['css:margin-left'] = 4;
        this.style['css:margin-right'] = 4;
        this.style['css:margin-top'] = 11;
        this.style['css:margin-bottom'] = 16;
    }
    // the decorator needs the declaration: the type is the one of `FloatingActionButtonProperties`
    @cssProperty color: Color;

    public variant: ButtonVariant = 'prominentGlass';
    public fabSize: string;
    public fabCustomSize: number;
    private _stopObservingScroll: () => void;
    private _stopObservingShrinkScroll: () => void;

    /** @internal */
    observeScroll(target: View) {
        this._stopObservingScroll?.();
        this._stopObservingScroll = target ? observeScrollDirection(target, (direction) => (direction === 'down' ? (this as any).hide() : (this as any).show())) : null;
    }
    /** @internal */
    observeShrinkScroll(target: View) {
        this._stopObservingShrinkScroll?.();
        this._stopObservingShrinkScroll = target ? observeScrollDirection(target, (direction) => (this.expanded = direction === 'up')) : null;
    }
    disposeNativeView() {
        this._stopObservingScroll?.();
        this._stopObservingScroll = null;
        this._stopObservingShrinkScroll?.();
        this._stopObservingShrinkScroll = null;
        super.disposeNativeView();
    }


    public isLoading: boolean;
    /**
     * @internal //copied from image common
     */
    protected async _createImageSourceFromSrc(value: string | ImageSource | ImageAsset) {
        const originalValue = value;
        if (typeof value === 'string' || value instanceof String) {
            value = value.trim();
            this.imageSource = null;
            this['_url'] = value;

            this.isLoading = true;

            let source: ImageSource;
            const imageLoaded = () => {
                const currentValue = this.src;
                if (currentValue !== originalValue) {
                    return;
                }
                this.imageSource = source;
                this.isLoading = false;
            };

            if (Utils.isDataURI(value)) {
                const base64Data = value.split(',')[1];
                if (base64Data !== undefined) {
                    // if (sync) {
                    source = await ImageSource.fromBase64(base64Data);
                    imageLoaded();
                    // } else {
                    //     source.fromBase64(base64Data).then(imageLoaded);
                    // }
                }
            } else if (Utils.isFileOrResourcePath(value)) {
                if (value.indexOf(Utils.RESOURCE_PREFIX) === 0) {
                    const resPath = value.substr(Utils.RESOURCE_PREFIX.length);
                    // if (sync) {
                    source = await ImageSource.fromResource(resPath);
                    imageLoaded();
                    // } else {
                    //     this.imageSource = null;
                    //     source.fromResource(resPath).then(imageLoaded);
                    // }
                } else if (value.indexOf(Utils.SYSTEM_PREFIX) === 0) {
                    // system image (SF Symbol on iOS)
                    source = await ImageSource.fromSystemImage(value.slice(Utils.SYSTEM_PREFIX.length));
                    imageLoaded();
                } else {
                    // if (sync) {
                    source = await ImageSource.fromFile(value);
                    imageLoaded();
                    // } else {
                    //     this.imageSource = null;
                    //     source.fromFile(value).then(imageLoaded);
                    // }
                }
            } else {
                this.imageSource = null;
                source = await ImageSource.fromUrl(value);
                imageLoaded();
            }
        } else if (value instanceof ImageSource) {
            // Support binding the imageSource trough the src property
            this.imageSource = value;
            this.isLoading = false;
        } else if (value instanceof ImageAsset) {
            ImageSource.fromAsset(value).then((result) => {
                this.imageSource = result;
                this.isLoading = false;
            });
        } else {
            // native source
            this.imageSource = new ImageSource(value);
            this.isLoading = false;
        }
    }
}
imageSourceProperty.register(FloatingActionButtonBase);
srcProperty.register(FloatingActionButtonBase);
sizeProperty.register(FloatingActionButtonBase);
expandedProperty.register(FloatingActionButtonBase);
hideOnScrollProperty.register(FloatingActionButtonBase);
shrinkOnScrollProperty.register(FloatingActionButtonBase);
