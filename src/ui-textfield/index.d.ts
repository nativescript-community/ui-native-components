/**
 * TextField component: core TextField augmented with helper/error/counter/floating label, strokes, `digits`...
 * Android uses Material TextInputLayout. iOS uses the native UITextField: Material only visuals are no-op,
 * functional additions (`digits`, `secureWithoutAutofill`, `requestFocus()`/`clearFocus()`) are kept.
 * @module @nativescript-community/ui-textfield
 */

import { TextField as NTextField } from '@nativescript/core';
import { TextFieldPluginProperties } from './index-common';
export { TextFieldPluginProperties };

export type TextFieldProperties = Partial<Pick<TextField, keyof TextField>>;
export interface TextField extends TextFieldPluginProperties {}
export class TextField extends NTextField {
    /*
     * nativeView
     * @Android : com.google.android.material.textfield.TextInputLayout
     * @iOS : UITextField
     */
    nativeViewProtected: any;

    secureWithoutAutofill: boolean;
    closeOnReturn: boolean;

    focus();
    blur();
    requestFocus();
    clearFocus();
    setSelection(start: number, stop?: number);
}

export function initTextInputEditText(); // android only
