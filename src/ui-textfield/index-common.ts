import { CSSType, Color, FormattedString, Property, TextField as NTextField } from '@nativescript/core';
import { createNativeFormattedText } from '@nativescript-community/ui-core/formatted-text';
import { cssProperty } from '@nativescript-community/ui-core';
import { VerticalTextAlignment } from '@nativescript-community/text';
import { LineBreak } from '@nativescript-community/ui-core/textbase/cssproperties';

/**
 * The properties the plugin adds to the core `TextField`: the JSX typings of the svelte bindings are built from this
 * interface, so a property is an element attribute when it is declared here. Merged into `TextFieldBase` below.
 */
export interface TextFieldPluginProperties {
    helper: string;
    helperColor: Color;
    counterMaxLength: number;
    errorColor: Color;
    error: string;
    floating: boolean;
    placeholderColor: Color;
    variant: 'outline' | 'underline' | 'filled' | 'none';
    strokeColor: Color;
    strokeInactiveColor: Color;
    strokeDisabledColor: Color;
    floatingColor: Color;
    floatingInactiveColor: Color;
    buttonColor: Color;
    /** The characters the user can type, the others are ignored. */
    digits: string;
    verticalTextAlignment: VerticalTextAlignment;
    lineBreak: LineBreak;
    /**
     * Rich text (spans) of the hint, it wins over `hint`.
     * `@nativescript-community/text` is used when it is installed (optional).
     * Android: the floating label of the TextInputLayout only draws plain text, the spans show in the hint of the field itself (`floating="false"`).
     */
    formattedHint: FormattedString;
}
export interface TextFieldBase extends TextFieldPluginProperties {}

@CSSType('TextField')
export abstract class TextFieldBase extends NTextField {
    abstract requestFocus();
    abstract clearFocus();

    // those 2 are not released yet
    secureWithoutAutofill: boolean;
    closeOnReturn: boolean;

    // the decorator needs the declaration: the types are the ones of `TextFieldPluginProperties`
    @cssProperty helper: string;
    @cssProperty helperColor: Color;
    @cssProperty counterMaxLength: number;
    @cssProperty errorColor: Color;
    @cssProperty floating = true;
    @cssProperty placeholderColor: Color;
    @cssProperty variant: 'outline' | 'underline' | 'filled' | 'none' = 'filled';
    @cssProperty error: string;
    @cssProperty strokeColor: Color;
    @cssProperty strokeInactiveColor: Color;
    @cssProperty strokeDisabledColor: Color;
    @cssProperty floatingColor: Color;
    @cssProperty floatingInactiveColor: Color;
    @cssProperty buttonColor: Color;
    @cssProperty digits: string;
    @cssProperty verticalTextAlignment: VerticalTextAlignment;
    @cssProperty lineBreak: LineBreak;

    /**
     * @internal native rich text of a FormattedString
     */
    protected createNativeRichText(formatted: FormattedString): any {
        return formatted ? createNativeFormattedText(formatted) : null;
    }
}

export const formattedHintProperty = new Property<TextFieldBase, FormattedString>({ name: 'formattedHint' });
formattedHintProperty.register(TextFieldBase);
