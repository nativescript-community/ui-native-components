import { VerticalTextAlignment, verticalTextAlignmentProperty } from '@nativescript-community/text';
import { cssProperty } from '@nativescript-community/ui-core';
import { dynamicElevationOffsetProperty, elevationProperty, getRippleColor, rippleColorAlphaProperty, rippleColorProperty, shapeProperty, themer } from '@nativescript-community/ui-core';
import { createStateListAnimator, getAttrColor, getColorStateList, getHorizontalGravity, getVerticalGravity, inflateLayout, isPostLollipop } from '@nativescript-community/ui-core/android/utils';
import {
    Background,
    Color,
    CoreTypes,
    ImageSource,
    Length,
    Utils,
    androidDynamicElevationOffsetProperty,
    androidElevationProperty,
    backgroundInternalProperty,
    colorProperty,
    fontSizeProperty,
    profile
} from '@nativescript/core';
import { textAlignmentProperty, textTransformProperty } from '@nativescript/core/ui/text-base';
import { ButtonBase, ButtonRole, imageSourceProperty, roleProperty, srcProperty, toMaterialVariant } from './index-common';

export class Button extends ButtonBase {
    // Material only properties: Android only
    @cssProperty elevation: number;
    @cssProperty dynamicElevationOffset: number;
    @cssProperty rippleColor: Color;
    @cssProperty rippleColorAlpha: number;
    @cssProperty shape: string;

    //TODO: remove as it needs to be added after TS 5.7 change https://github.com/microsoft/TypeScript/pull/59860
    [key: symbol]: (...args: any[]) => any | void;

    nativeViewProtected: com.google.android.material.button.MaterialButton;
    nativeTextViewProtected: com.google.android.material.button.MaterialButton;

    public isLoading: boolean;

    @profile
    public createNativeView() {
        // let layoutId;
        const variant = toMaterialVariant(this.variant);
        // let layoutIdName = 'ns_ui_button';
        let layoutStringId: string;
        if (variant === 'text') {
            layoutStringId = 'ns_ui_button_text';
        } else if (variant === 'flat') {
            layoutStringId = 'ns_ui_button_flat';
        } else if (variant === 'outline') {
            layoutStringId = 'ns_ui_button_outline';
        } else {
            layoutStringId = 'ns_ui_button';
            // contained
            // we need to set the default through css or user would not be able to overload it through css...
            this.style['css:margin-left'] = 10;
            this.style['css:margin-right'] = 10;
            this.style['css:margin-top'] = 12;
            this.style['css:margin-bottom'] = 12;
        }
        if (this.src) {
            layoutStringId += '_icon';
        }
        const view = inflateLayout(this._context, layoutStringId) as com.google.android.material.button.MaterialButton;
        if (this.src) {
            view.setIconGravity(0x2); //com.google.android.material.button.MaterialButton.ICON_GRAVITY_TEXT_START
            // view.setIconSize(Utils.layout.toDevicePixels(24));
        }
        // if (variant === 'outline') {
        //     view.setStrokeWidth(1);
        //     if (!grayColorStateList) {
        //         grayColorStateList = getColorStateList(new Color('gray').android);
        //     }
        //     view.setStrokeColor(grayColorStateList);
        // }
        return view;
    }

    // initNativeView() {
    //     TextBase.prototype.initNativeView.call(this);
    //     const nativeView = this.nativeViewProtected;
    //     const clickListener = new android.view.View.OnClickListener({
    //         onClick:()=>{
    //     this._emit(ButtonBase.tapEvent);
    //         }
    //     });
    //     nativeView.setOnClickListener(clickListener);
    //     (<any>nativeView).clickListener = clickListener;
    // }
    [roleProperty.setNative](value: ButtonRole) {
        // destructive uses the theme error color: background for contained buttons, text and ripple for the others
        const nativeView = this.nativeViewProtected;
        if (value === 'destructive') {
            const errorColor = getAttrColor(this._context, 'colorError');
            const stateList = getColorStateList(errorColor);
            if (toMaterialVariant(this.variant) === 'contained') {
                nativeView.setBackgroundTintList(stateList);
            } else {
                nativeView.setTextColor(stateList);
                nativeView.setIconTint(stateList);
            }
        }
    }
    [rippleColorProperty.setNative](value: Color) {
        this.nativeViewProtected.setRippleColor(value ? getColorStateList(getRippleColor(value, this.rippleColorAlpha)) : null);
    }
    [rippleColorAlphaProperty.setNative](value: number) {
        const rippleColor = this.rippleColor;
        if (rippleColor) {
            this.nativeViewProtected.setRippleColor(getColorStateList(getRippleColor(rippleColor, value)));
        }
    }
    defaultAppearanceModel;
    [shapeProperty.setNative](shape: string) {
        const appearanceModel = themer.getShape(shape);
        if (!shape) {
            if (this.defaultAppearanceModel) {
                this.nativeViewProtected.setShapeAppearanceModel(this.defaultAppearanceModel);
            }
        } else {
            if (!this.defaultAppearanceModel) {
                this.defaultAppearanceModel = this.nativeViewProtected.getShapeAppearanceModel();
            }
            this.nativeViewProtected.setShapeAppearanceModel(appearanceModel);
        }
    }

    getDefaultElevation(): number {
        return 2; // 2dp @dimen/mtrl_btn_elevation
    }

    getDefaultDynamicElevationOffset(): number {
        return 6; // 6dp @dimen/mtrl_btn_pressed_z
    }

    createStateListAnimatorTimeout;
    createStateListAnimator() {
        if (!this.createStateListAnimatorTimeout) {
            this.createStateListAnimatorTimeout = setTimeout(() => {
                this.createStateListAnimatorTimeout = null;
                if (this._context) {
                    createStateListAnimator(this, this.nativeViewProtected);
                }
            });
        }
    }
    [elevationProperty.setNative](value: number) {
        if (isPostLollipop) {
            this.createStateListAnimator();
        } else {
            const newValue = Length.toDevicePixels(typeof value === 'string' ? Length.parse(value) : value, 0);
            androidx.core.view.ViewCompat.setElevation(this.nativeViewProtected, newValue);
        }
    }
    [dynamicElevationOffsetProperty.setNative](value: number) {
        if (isPostLollipop) {
            this.createStateListAnimator();
        } else {
            const newValue = Length.toDevicePixels(typeof value === 'string' ? Length.parse(value) : value, 0);
            androidx.core.view.ViewCompat.setTranslationZ(this.nativeViewProtected, newValue);
        }
    }
    [androidElevationProperty.setNative](value: number) {
        // override to prevent override of elevation
    }
    [androidDynamicElevationOffsetProperty.setNative](value: number) {
        // override to prevent override of dynamicElevationOffset
    }

    setCornerRadius(value) {
        this.nativeViewProtected.setCornerRadius(value);
    }
    /** a corner of its own each, in pixels (`border-top-left-radius`...): a button joined to its neighbours is round on one side only */
    setCornerRadii(topLeft: number, topRight: number, bottomRight: number, bottomLeft: number) {
        const nativeView = this.nativeViewProtected;
        nativeView.setShapeAppearanceModel(
            nativeView.getShapeAppearanceModel().toBuilder().setTopLeftCornerSize(topLeft).setTopRightCornerSize(topRight).setBottomRightCornerSize(bottomRight).setBottomLeftCornerSize(bottomLeft).build()
        );
    }
    setStrokeWidth(value) {
        this.nativeViewProtected.setStrokeWidth(value);
    }
    [textTransformProperty.setNative](value: CoreTypes.TextTransformType) {
        this.nativeViewProtected.setAllCaps(value !== 'none');
    }
    [backgroundInternalProperty.getDefault]() {
        return null;
    }
    [backgroundInternalProperty.setNative](value: android.graphics.drawable.Drawable | Background) {
        const view = this.nativeTextViewProtected;
        if (view) {
            if (value instanceof android.graphics.drawable.Drawable) {
                view.setBackgroundDrawable(value);
            } else {
                if (value.color) {
                    view.setBackgroundColor(value.color.android);
                }
                const { borderTopLeftRadius, borderTopRightRadius, borderBottomRightRadius, borderBottomLeftRadius } = value;
                if (borderTopLeftRadius === borderTopRightRadius && borderTopRightRadius === borderBottomRightRadius && borderBottomRightRadius === borderBottomLeftRadius) {
                    if (borderTopLeftRadius !== 0) {
                        this.setCornerRadius(borderTopLeftRadius);
                    }
                } else {
                    this.setCornerRadii(borderTopLeftRadius, borderTopRightRadius, borderBottomRightRadius, borderBottomLeftRadius);
                }
                if (value.borderTopWidth !== 0) {
                    view.setStrokeWidth(value.borderTopWidth);
                }
                if (value.borderTopColor) {
                    view.setStrokeColor(getColorStateList(value.borderTopColor.android));
                }
                if (value.image) {
                    this._createImageSourceFromSrc(value.image as any, false);
                }
            }
        }
    }

    [textAlignmentProperty.setNative](value: CoreTypes.TextAlignmentType) {
        this.nativeTextViewProtected.setGravity(getHorizontalGravity(value) | getVerticalGravity(this.verticalTextAlignment));
    }
    [verticalTextAlignmentProperty.setNative](value: VerticalTextAlignment) {
        this.nativeTextViewProtected.setGravity(getHorizontalGravity(this.textAlignment) | getVerticalGravity(value));
    }

    settingImageSourceAsIcon = false;
    hasResIcon = false;
    [imageSourceProperty.setNative](value: ImageSource) {
        const nativeView = this.nativeViewProtected;
        if (value && value.android) {
            if (this.settingImageSourceAsIcon) {
                const fontSize = this.fontSize || nativeView.getTextSize();
                nativeView.setIconSize(Math.min(value.width, Utils.layout.toDevicePixels(fontSize)));
                // nativeView.setIconGravity(android.view.Gravity.RIGHT);
                nativeView.setIconPadding(0);
            } else {
                // nativeView.setIconGravity(android.view.Gravity.CENTER);
                nativeView.setIconPadding(0);
                // nativeView.setPadding(0, 0, 0, 0);
                nativeView.setIconTint(null);
                // nativeView.setText(null);
                nativeView.setIconSize(Math.max(Utils.layout.toDevicePixels(this.getMeasuredWidth()), Utils.layout.toDevicePixels(this.getMeasuredHeight())));
            }
            nativeView.setIcon(new android.graphics.drawable.BitmapDrawable(value.android));
        } else {
            nativeView.setIcon(null);
        }
    }

    setImageSource(value, asIcon = true) {
        this.settingImageSourceAsIcon = asIcon;
        this.imageSource = value;
    }

    [srcProperty.setNative](value: any) {
        if (typeof value === 'string' && value.startsWith(Utils.RESOURCE_PREFIX)) {
            // a vector drawable cannot be decoded as an image
            const context = this._context;
            const identifier = context.getResources().getIdentifier(value.slice(Utils.RESOURCE_PREFIX.length), 'drawable', context.getPackageName());
            if (identifier > 0) {
                this.nativeViewProtected.setIconPadding(0);
                this.nativeViewProtected.setIcon(androidx.appcompat.content.res.AppCompatResources.getDrawable(context, identifier));
                this.hasResIcon = true;
                // like the other icons: the size of the font (css `font-size`) is the size of the icon
                if (this.style.fontSize) {
                    this.nativeViewProtected.setIconSize(Utils.layout.toDevicePixels(this.style.fontSize));
                }
                return;
            }
        }
        this.hasResIcon = false;
        this._createImageSourceFromSrc(value);
    }
    [fontSizeProperty.setNative](value) {
        super[fontSizeProperty.setNative](value);
        if (this.hasResIcon && typeof value === 'number') {
            this.nativeViewProtected.setIconSize(Utils.layout.toDevicePixels(value));
        }
    }
    [colorProperty.setNative](value) {
        const color = value instanceof Color ? value.android : value;
        super[colorProperty.setNative](value);
        this.nativeViewProtected.setIconTint(getColorStateList(color));
    }
}
