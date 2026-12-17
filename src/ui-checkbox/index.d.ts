/**
 * Checkbox with a label and an indeterminate state.
 * Android uses the Material 3 MaterialCheckBox. iOS uses a toggle button with SF Symbols.
 * @module @nativescript-community/ui-checkbox
 */

import { View } from '@nativescript/core';
import { CheckBoxProperties } from './index-common';

export { CheckBoxProperties };

export interface CheckBox extends CheckBoxProperties {}
export class CheckBox extends View {
    /** name of the event raised when the user toggles the checkbox */
    public static checkedChangeEvent: string;
}
