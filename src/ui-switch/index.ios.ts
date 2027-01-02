import { Background, Color, backgroundInternalProperty } from '@nativescript/core';
import { checkedProperty } from '@nativescript/core/ui/switch';
import { applyBorderBackground } from '@nativescript-community/ui-core/border-background';

import { SwitchBase, SwitchToggleEventData, onBackgroundColorProperty } from './index-common';

@NativeClass
class SwitchToggleHandlerImpl extends NSObject {
    private owner: WeakRef<Switch>;

    public static initWithOwner(owner: WeakRef<Switch>): SwitchToggleHandlerImpl {
        const handler = SwitchToggleHandlerImpl.new() as SwitchToggleHandlerImpl;
        handler.owner = owner;
        return handler;
    }

    public valueChanged(sender: UISwitch) {
        this.owner?.deref()?.onNativeToggle(sender);
    }

    public static ObjCExposedMethods = {
        valueChanged: { returns: interop.types.void, params: [UISwitch] }
    };
}

// TODO: for now iOS uses system switch
// the tints and the thumb icon of the Android switch are not applied here: only `onBackgroundColor`, `controlled` and `toggle` are
export class Switch extends SwitchBase {
    private toggleHandler: NSObject;

    initNativeView() {
        super.initNativeView();
        const nativeView = this.nativeViewProtected as UISwitch;
        // replaces the handler of the core Switch, which always writes the tapped state into `checked`; `controlled` has to decide first
        nativeView.removeTargetActionForControlEvents(null, null, UIControlEvents.ValueChanged);
        this.toggleHandler = SwitchToggleHandlerImpl.initWithOwner(new WeakRef(this));
        nativeView.addTargetActionForControlEvents(this.toggleHandler, 'valueChanged', UIControlEvents.ValueChanged);
    }

    disposeNativeView() {
        this.toggleHandler = null;
        super.disposeNativeView();
    }

    onNativeToggle(sender: UISwitch) {
        const requested = sender.on;
        if (this.controlled) {
            // UIKit has already moved the thumb: it goes back to the state of `checked`
            sender.setOnAnimated(!!this.checked, true);
        } else {
            checkedProperty.nativeValueChange(this, requested);
        }
        this.notify<SwitchToggleEventData>({ eventName: SwitchBase.toggleEvent, object: this, value: requested });
    }

    // The core iOS switch recolours the track when `checked` changes, from `backgroundColor` for the on track: here the on track is `onBackgroundColor`, and with an
    // `offBackgroundColor` set the core implementation read an undefined color and threw, before `checkedChange` was sent: the tap switched the thumb only.
    _onCheckedPropertyChanged(newValue: boolean) {
        if (newValue) {
            this._addVisualState('checked');
        } else {
            this._removeVisualState('checked');
        }
        const color = newValue ? this.onBackgroundColor : this.offBackgroundColor;
        if (color || this.offBackgroundColor || this.onBackgroundColor) {
            this['setNativeBackgroundColor'](color ?? null);
        }
    }

    [onBackgroundColorProperty.setNative](value) {
        if (value) {
            this.nativeViewProtected.onTintColor = value instanceof Color ? value.ios : value;
        }
        else {
            this.nativeViewProtected.onTintColor = null;
        }
    }

    [backgroundInternalProperty.setNative](value: Background) {
        applyBorderBackground(this, value);
    }
}
