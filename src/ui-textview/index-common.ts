import { VerticalTextAlignment } from '@nativescript-community/text';
import { cssProperty } from '@nativescript-community/ui-core';
import { CSSType, Color, TextView as NSTextView } from '@nativescript/core';

/**
 * The properties the plugin adds to the core `TextView`: the JSX typings of the svelte bindings are built from this
 * interface, so a property is an element attribute when it is declared here. Merged into `TextViewBase` below.
 */
export interface TextViewPluginProperties {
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
    verticalTextAlignment: VerticalTextAlignment;
}
export interface TextViewBase extends TextViewPluginProperties {}

@CSSType('TextView')
export abstract class TextViewBase extends NSTextView {
    abstract requestFocus();
    abstract clearFocus();

    // the decorator needs the declaration: the types are the ones of `TextViewPluginProperties`
    @cssProperty helper: string;
    @cssProperty helperColor: Color;
    @cssProperty counterMaxLength: number;
    @cssProperty errorColor: Color;
    @cssProperty floating: boolean;
    @cssProperty placeholderColor: Color;
    @cssProperty variant: 'outline' | 'underline' | 'filled' | 'none' = 'filled';
    @cssProperty error: string;
    @cssProperty strokeColor: Color;
    @cssProperty strokeInactiveColor: Color;
    @cssProperty strokeDisabledColor: Color;
    @cssProperty floatingColor: Color;
    @cssProperty floatingInactiveColor: Color;
    @cssProperty buttonColor: Color;
    @cssProperty verticalTextAlignment: VerticalTextAlignment;
}
