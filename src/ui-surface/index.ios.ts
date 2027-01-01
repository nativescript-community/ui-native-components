import { cssProperty, elevationProperty } from '@nativescript-community/ui-core';
import { ElevationShadow } from '@nativescript-community/ui-core/elevation-shadow';
import { Color, Utils } from '@nativescript/core';
import { LiquidGlass } from '@nativescript/core/ui/layouts/liquid-glass';
import { supportsGlass } from '@nativescript/core/utils/constants';
import { SurfaceProperties, SurfaceVariant, blurEdgeProperty, blurSolidProperty, interactiveProperty, tintProperty, variantProperty } from './index-common';

const SHADOW_LAYER = 'ui-surface.shadow';
// only the buggy cores define `onMeasure` on LiquidGlass itself
const CORE_MEASURES_WITHOUT_PADDING = Object.prototype.hasOwnProperty.call(LiquidGlass.prototype, 'onMeasure');
export * from './index-common';

/**
 * iOS: the Liquid Glass layout of core (iOS 26+) with a variant and a capsule shape. Before iOS 26 the glass is a system blur.
 */
export interface Surface extends SurfaceProperties {}
export class Surface extends LiquidGlass {
    nativeViewProtected: UIVisualEffectView;
    @cssProperty elevation: number;
    private readonly shadow = new ElevationShadow(SHADOW_LAYER);
    private maskKey = '';

    public createNativeView() {
        const view = super.createNativeView() as UIVisualEffectView;
        this.mEffectView = view;
        this.effectKey = '';
        this.updateEffect();
        return view;
    }
    private mEffectView: UIVisualEffectView;
    private effectKey = '';

    private updateEffect() {
        const view = this.mEffectView;
        if (!view) {
            return;
        }
        // variant, interactive and tint each call this when the view is set up: the effect is replaced only when one of them changed
        const key = `${this.variant}|${!!this.interactive}|${this.tint?.argb}`;
        if (key === this.effectKey) {
            return;
        }
        this.effectKey = key;
        let effect: UIVisualEffect;
        if (this.variant === 'blur') {
            effect = UIBlurEffect.effectWithStyle(UIBlurEffectStyle.SystemThinMaterial);
        } else if (supportsGlass()) {
            const glass = (global as any).UIGlassEffect.effectWithStyle(this.variant === 'clear' ? 1 : 0);
            glass.interactive = !!this.interactive;
            if (this.tint) {
                glass.tintColor = this.tint.ios;
            }
            effect = glass;
        } else {
            effect = UIBlurEffect.effectWithStyle(this.variant === 'clear' ? UIBlurEffectStyle.SystemUltraThinMaterial : UIBlurEffectStyle.SystemThinMaterial);
        }
        view.effect = effect;
    }

    // Old cores (before NativeScript#11562) override `onMeasure` of LiquidGlass to measure its content without the padding, but lay it out with the padding: the content overflows
    // the surface (icons seem to be shifted down). There the padding is taken from the available space and added back to the size. A fixed core measures inside the padding itself.
    onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
        if (!CORE_MEASURES_WITHOUT_PADDING) {
            super.onMeasure(widthMeasureSpec, heightMeasureSpec);
            return;
        }
        const horizontal = this.effectivePaddingLeft + this.effectivePaddingRight + this.effectiveBorderLeftWidth + this.effectiveBorderRightWidth;
        const vertical = this.effectivePaddingTop + this.effectivePaddingBottom + this.effectiveBorderTopWidth + this.effectiveBorderBottomWidth;
        const reduce = (spec: number, amount: number) => {
            const mode = Utils.layout.getMeasureSpecMode(spec);
            return mode === Utils.layout.UNSPECIFIED ? spec : Utils.layout.makeMeasureSpec(Math.max(0, Utils.layout.getMeasureSpecSize(spec) - amount), mode);
        };
        super.onMeasure(reduce(widthMeasureSpec, horizontal), reduce(heightMeasureSpec, vertical));
        this.setMeasuredDimension(this.getMeasuredWidth() + horizontal, this.getMeasuredHeight() + vertical);
    }

    // The core clips the layer to the border radius each time the style is applied (when a page comes back, the css state changes...): the shadow is outside of the bounds, so it must not be clipped
    _setNativeClipToBounds() {
        super._setNativeClipToBounds();
        if (this.elevation && this.nativeViewProtected) {
            this.nativeViewProtected.clipsToBounds = false;
        }
    }

    // the capsule shape, unless the style has a border-radius
    onLayout(left: number, top: number, right: number, bottom: number): void {
        super.onLayout(left, top, right, bottom);
        const view = this.nativeViewProtected;
        if (view && !this.borderRadius && this.variant !== 'blur') {
            const height = Utils.layout.toDeviceIndependentPixels(bottom - top);
            view.layer.cornerRadius = height / 2;
            view.layer.cornerCurve = 'continuous';
        }
        this.updateShadow();
        this.updateBlurMask();
    }

    // The shadow is a layer inside the glass view, under what the view draws: being in the layer of the view it moves and scales with it when the glass reacts to a touch.
    private updateShadow() {
        const view = this.nativeViewProtected;
        if (!view) {
            return;
        }
        if (this.elevation > 0) {
            view.layer.masksToBounds = false;
        }
        this.shadow.update(view.layer, view.bounds, this.elevation);
    }

    // A system blur view takes its mask as a view: its layer mask is ignored
    private updateBlurMask() {
        const view = this.nativeViewProtected;
        if (!view) {
            return;
        }
        if (this.variant !== 'blur' || !this.blurEdge) {
            view.maskView = null;
            this.maskKey = '';
            return;
        }
        const { height, width } = view.bounds.size;
        const key = `${this.blurEdge},${this.blurSolid},${width},${height}`;
        if (key === this.maskKey) {
            return;
        }
        this.maskKey = key;
        const top = this.blurEdge === 'top';
        const gradient = CAGradientLayer.layer();
        gradient.frame = view.bounds;
        gradient.colors = NSArray.arrayWithArray([UIColor.blackColor.CGColor, UIColor.blackColor.CGColor, UIColor.clearColor.CGColor]);
        gradient.locations = NSArray.arrayWithArray([0, this.blurSolid ?? 0, 1]);
        gradient.startPoint = CGPointMake(0.5, top ? 0 : 1);
        gradient.endPoint = CGPointMake(0.5, top ? 1 : 0);
        const mask = UIView.alloc().initWithFrame(view.bounds);
        mask.layer.addSublayer(gradient);
        view.maskView = mask;
    }

    [variantProperty.setNative](value: SurfaceVariant) {
        this.updateEffect();
        this.updateBlurMask();
    }
    [blurEdgeProperty.setNative]() {
        this.updateBlurMask();
    }
    [blurSolidProperty.setNative]() {
        this.updateBlurMask();
    }
    [interactiveProperty.setNative](value: boolean) {
        this.updateEffect();
    }
    [tintProperty.setNative](value: Color) {
        this.updateEffect();
    }
    [elevationProperty.setNative](value: number) {
        this.updateShadow();
    }
    disposeNativeView() {
        this.shadow.remove();
        super.disposeNativeView();
    }
}
variantProperty.register(Surface);
interactiveProperty.register(Surface);
tintProperty.register(Surface);
blurEdgeProperty.register(Surface);
blurSolidProperty.register(Surface);
