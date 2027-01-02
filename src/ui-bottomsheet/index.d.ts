/**
 * BottomSheet: adds `showBottomSheet()`/`closeBottomSheet()` to every View.
 * Android uses Material BottomSheetDialogFragment. iOS uses the native UISheetPresentationController.
 * @module @nativescript-community/ui-bottomsheet
 */

import { View, ViewBase } from '@nativescript/core';
import { BottomSheetAppearance, BottomSheetDetent, BottomSheetHandle, BottomSheetNativeState, BottomSheetOptions, ShownBottomSheetData } from './index-common';

export { BottomSheetAppearance, BottomSheetDetent, BottomSheetHandle, BottomSheetNativeState, BottomSheetOptions, ShownBottomSheetData };

export declare abstract class ViewWithBottomSheetBase extends View {
    // used when triggering the closing of the bottomsheet
    /**
     * @hidden
     */
    protected _closeBottomSheetCallback: Function;

    // used when the bottomSheet is dismissed
    /**
     * @hidden
     */
    public _onDismissBottomSheetCallback: Function;

    /**
     * @hidden
     */
    _bottomSheetFragment: any; // com.google.android.material.bottomsheet.BottomSheetDialogFragment

    /**
     * @hidden
     */
    protected abstract _hideNativeBottomSheet(parent: any, whenClosedCallback: any): void;

    /**
     * @hidden
     */
    protected _bottomSheetContext: any;

    /**
     * @hidden
     */
    _raiseShownBottomSheetEvent(): void;

    /**
     * @hidden
     */
    public _bottomSheetClosed(): void;

    /**
     * @hidden
     */
    protected abstract _showNativeBottomSheet(parent: View, options: BottomSheetOptions): void;

    /**
     * @hidden
     */
    protected _commonShowNativeBottomSheet(parent: View, options: BottomSheetOptions): void;

    /**
     * @hidden
     */
    protected _raiseShowingBottomSheetEvent(): void;

    /**
     * closes the current BottomSheet
     *
     * @param args anything you want as a result of the `showBottomSheet` Promise
     */
    public closeBottomSheet(...args: any): void;

    /**
     *  shows a modal BottomSheet
     *
     * @param {BottomSheetOptions} options
     * @returns {View} view - the view shown in the BottomSheet
     */
    public showBottomSheet(options: BottomSheetOptions): ViewBase;

    /**
     * Moves the shown sheet to a detent
     * @param index index in the `detents` option
     */
    public setBottomSheetDetentIndex(index: number, animated?: boolean): void;

    /**
     * Index of the detent the sheet currently rests at
     */
    public getBottomSheetDetentIndex(): number;

    /**
     * Locks the sheet in place: its content gets every drag, as when it reorders a list. Call it from any view in the sheet.
     * @param locked `true` while the content drags something, `false` once it is done
     */
    public setBottomSheetDragLocked(locked: boolean): void;

    /**
     * Changes the colour of the surface and of the drag handle of the shown sheet, for a theme that changes while the sheet is open. What is not given is left as it is.
     * Can be called from any view in the sheet.
     */
    public updateBottomSheetAppearance(appearance: BottomSheetAppearance): void;

    /**
     * (Android only) Whether this view takes part in the nested scrolling of the sheet, which is what lets a scrolled child and the drag of the sheet hand the touches to each other.
     * `undefined` (default): the library decides, it turns it on for ScrollView, ListView, WebView and the `trackingScrollView` when the sheet opens.
     * `false`: never. A scroll view that has nothing to scroll should be set to `false`, or the sheet cannot be dragged from its content.
     * `true`: also for a view the library does not know.
     * It can be changed while the sheet is shown. Ignored on iOS, where UIKit hands a drag at the top of a scroll view to the sheet.
     * @platform android
     */
    public bottomSheetNestedScrolling?: boolean;
}
export function install(): void;

declare module '@nativescript/core/ui/core/view' {
    interface View {
        closeBottomSheet(...args: any): void;
        showBottomSheet(options: BottomSheetOptions): ViewBase;
        setBottomSheetDetentIndex(index: number, animated?: boolean): void;
        getBottomSheetDetentIndex(): number;
        setBottomSheetDragLocked(locked: boolean): void;
        updateBottomSheetAppearance(appearance: BottomSheetAppearance): void;
        bottomSheetNestedScrolling?: boolean;
    }
}
