import { Color, Utils } from '@nativescript/core';
import { LiquidGlass } from '@nativescript/core/ui/layouts/liquid-glass';
import { supportsGlass } from '@nativescript/core/utils/constants';
import { SurfaceProperties, SurfaceVariant, blurEdgeProperty, blurSolidProperty, elevationProperty, interactiveProperty, tintProperty, variantProperty } from './index-common';

const SHADOW_LAYER = 'ui-surface.shadow';
const MAX_CELL_DEPTH = 8;
export * from './index-common';

/**
 * iOS: the Liquid Glass layout of core (iOS 26+) with a variant and a capsule shape. Before iOS 26 the glass is a system blur.
 */
export interface Surface extends SurfaceProperties {}
export class Surface extends LiquidGlass {
    nativeViewProtected: UIVisualEffectView;

    public createNativeView() {
        const view = super.createNativeView() as UIVisualEffectView;
        this.mEffectView = view;
        this.updateEffect();
        return view;
    }
    private mEffectView: UIVisualEffectView;

    private updateEffect() {
        const view = this.mEffectView;
        if (!view) {
            return;
        }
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

    // The core LiquidGlass measures its content without the padding, but lays it out with the padding: the content overflows
    // the surface (icons seem to be shifted down). The padding is taken from the available space and added back to the size.
    onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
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
        if (this.elevation) {
            this.unclipCell();
        }
    }

    // A list cell clips what falls outside of it, and the shadow does: the views between the glass and the cell must not clip either
    private unclipCell() {
        const chain: UIView[] = [];
        let current = this.nativeViewProtected?.superview;
        while (current && chain.length < MAX_CELL_DEPTH) {
            chain.push(current);
            if (current instanceof UICollectionViewCell || current instanceof UITableViewCell) {
                chain.forEach((view) => (view.clipsToBounds = false));
                return;
            }
            current = current.superview;
        }
    }

    // The shadow is a layer inside the glass view, under what the view draws, and it only shows outside of the shape (a layer shadow of the glass itself would show through it as a grey fill).
    // Being in the layer of the view it moves and scales with it when the glass reacts to a touch.
    private updateShadow() {
        const view = this.nativeViewProtected;
        if (!view) {
            return;
        }
        const layer = view.layer;
        const sublayers = layer.sublayers;
        let shadow: CALayer;
        for (let index = 0; index < (sublayers?.count ?? 0); index++) {
            if (sublayers.objectAtIndex(index).name === SHADOW_LAYER) {
                shadow = sublayers.objectAtIndex(index);
            }
        }
        if (!this.elevation) {
            shadow?.removeFromSuperlayer();
            return;
        }
        if (!shadow) {
            shadow = CALayer.layer();
            shadow.name = SHADOW_LAYER;
            layer.insertSublayerAtIndex(shadow, 0);
        }
        layer.masksToBounds = false;
        // a capsule like the glass: layer.cornerRadius is 0 when the style has a border-radius, and the cut-out of the shadow would be a rectangle
        const { height, width } = view.bounds.size;
        const shape = UIBezierPath.bezierPathWithRoundedRectCornerRadius(CGRectMake(0, 0, width, height), Math.min(width, height) / 2);
        shadow.frame = view.bounds;
        shadow.shadowColor = UIColor.blackColor.CGColor;
        shadow.shadowOpacity = 0.28;
        shadow.shadowOffset = CGSizeMake(0, this.elevation);
        shadow.shadowRadius = this.elevation * 1.6;
        shadow.shadowPath = shape.CGPath;
        const outside = UIBezierPath.bezierPathWithRect(CGRectMake(-100, -100, width + 200, height + 200));
        outside.appendPath(shape);
        const mask = CAShapeLayer.layer();
        mask.path = outside.CGPath;
        mask.fillRule = 'even-odd';
        mask.frame = view.bounds;
        shadow.mask = mask;
    }

    // A system blur view takes its mask as a view: its layer mask is ignored
    private updateBlurMask() {
        const view = this.nativeViewProtected;
        if (!view) {
            return;
        }
        if (this.variant !== 'blur' || !this.blurEdge) {
            view.maskView = null;
            return;
        }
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
}
variantProperty.register(Surface);
interactiveProperty.register(Surface);
tintProperty.register(Surface);
elevationProperty.register(Surface);
blurEdgeProperty.register(Surface);
blurSolidProperty.register(Surface);
