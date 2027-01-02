import { applyMixins } from '@nativescript-community/ui-core';
import { AndroidActivityBackPressedEventData, Application, Color, Utils, View, fromObject } from '@nativescript/core';
import { BottomSheetAppearance, BottomSheetDetent, BottomSheetHandle, BottomSheetNativeState, BottomSheetOptions, StateBottomSheet, ViewWithBottomSheetBase } from './index-common';

export { ViewWithBottomSheetBase } from './index-common';

interface BottomSheetDataOptions {
    owner: View;
    options: BottomSheetOptions;
    shownCallback: () => void;
    dismissCallback: () => void;
}

function getId(id: string) {
    const context: android.content.Context = Application.android.context;
    return context.getResources().getIdentifier(id, 'id', context.getPackageName());
}

@NativeClass
class ChangeStateBottomSheet extends com.google.android.material.bottomsheet.BottomSheetBehavior.BottomSheetCallback {
    constructor(private owner: WeakRef<ViewWithBottomSheet>) {
        super();
        return global.__native(this);
    }

    onSlide(bottomSheet: android.view.View, slideOffset: number) {
        const owner = this.owner?.get();
        owner?.updateDimForSlide(slideOffset);
        if (owner && this.checkActiveCallback()) {
            owner._onChangeStateBottomSheetCallback(StateBottomSheet.DRAGGING, slideOffset);
        }
    }

    onStateChanged(bottomSheet: android.view.View, newState: number) {
        const owner = this.owner?.get();
        if (!owner) {
            return;
        }
        owner.updateDimForState(newState);
        if (this.checkActiveCallback()) {
            const status = this.getStateBottomSheetFromBottomSheetBehavior(newState);
            if (status !== undefined) {
                owner._onChangeStateBottomSheetCallback(status);
            }
        }
        if (owner._onDetentChange && owner._detentCount > 0 && newState !== com.google.android.material.bottomsheet.BottomSheetBehavior.STATE_DRAGGING && newState !== com.google.android.material.bottomsheet.BottomSheetBehavior.STATE_SETTLING) {
            const index = owner.getBottomSheetDetentIndex();
            if (index >= 0) {
                owner._onDetentChange(index);
            }
        }
    }

    private checkActiveCallback() {
        return this.owner?.get()?._onChangeStateBottomSheetCallback;
    }

    public getStateBottomSheetFromBottomSheetBehavior(state: number): StateBottomSheet | undefined {
        switch (state) {
            case com.google.android.material.bottomsheet.BottomSheetBehavior.STATE_HIDDEN:
                return StateBottomSheet.CLOSED;
            case com.google.android.material.bottomsheet.BottomSheetBehavior.STATE_EXPANDED:
                return StateBottomSheet.EXPANDED;
            case com.google.android.material.bottomsheet.BottomSheetBehavior.STATE_COLLAPSED:
                return StateBottomSheet.COLLAPSED;
            case com.google.android.material.bottomsheet.BottomSheetBehavior.STATE_DRAGGING:
                return StateBottomSheet.DRAGGING;
            default:
                // @ts-ignore
                return;
        }
    }
}

const NATIVE_STATE_NAMES: Record<number, BottomSheetNativeState> = { 1: 'dragging', 2: 'settling', 3: 'expanded', 4: 'collapsed', 5: 'hidden', 6: 'half_expanded' };

const DRAG_HANDLE_MARGIN = 28;
const GRABBER_TAG = 'ui-bottomsheet-grabber';
const KEYBOARD_TAG = 'ui-bottomsheet-keyboard';

function toAndroidColor(color: Color | string) {
    return (color instanceof Color ? color : new Color(color)).android as number;
}

/**
 * Android: the detents are the stops of BottomSheetBehavior (collapsed, half expanded, expanded).
 */
export class ViewWithBottomSheet extends ViewWithBottomSheetBase {
    _bottomSheetFragment: com.nativescript.ui.bottomsheet.BottomSheetDialogFragment;
    _bottomSheetOptions: BottomSheetOptions;
    _bottomSheetBehavior: com.google.android.material.bottomsheet.BottomSheetBehavior<android.view.View>;
    _detentCount = 0;
    _detentHeights: number[] = [];
    _baseDimAmount = 0.32;
    _undimmedIndex: number;
    _bottomSheetWindow: android.view.Window;
    _onDetentChange: (index: number) => void;
    _previousNavigationBarColor: number;
    _maxHeightPx: number | undefined;
    _bottomSheetNestedScrolling: boolean | undefined;
    _bottomSheetView: android.view.View;
    _appearance: BottomSheetAppearance = {};
    // the part of the soft keyboard that is over the sheet, in pixels (`avoidKeyboard`)
    _keyboardLift = 0;
    _keyboardLayoutListener: android.view.ViewTreeObserver.OnGlobalLayoutListener;

    get bottomSheetNestedScrolling() {
        return this._bottomSheetNestedScrolling;
    }
    set bottomSheetNestedScrolling(enabled: boolean | undefined) {
        this._bottomSheetNestedScrolling = enabled;
        const native = this.nativeViewProtected;
        if (enabled === undefined || !(native instanceof android.view.View) || androidx.core.view.ViewCompat.isNestedScrollingEnabled(native) === enabled) {
            return;
        }
        androidx.core.view.ViewCompat.setNestedScrollingEnabled(native, enabled);
        // the behavior finds its scrolling child when laid out
        native.requestLayout();
    }

    createBottomSheetHandle(): BottomSheetHandle {
        const read = <T>(getter: (owner: ViewWithBottomSheet) => T) => getter(this);
        return {
            view: this,
            get behavior() {
                return read((owner) => owner._bottomSheetBehavior);
            },
            get window() {
                return read((owner) => owner._bottomSheetWindow);
            },
            get state() {
                return read((owner) => (owner._bottomSheetBehavior ? NATIVE_STATE_NAMES[owner._bottomSheetBehavior.getState()] : undefined));
            },
            get detentCount() {
                return read((owner) => owner._detentCount || 0);
            },
            get detentHeights() {
                return read((owner) => owner._detentHeights || []);
            }
        };
    }

    resolveMaxHeight(maxHeight: BottomSheetOptions['maxHeight']) {
        if (maxHeight === undefined) {
            return undefined;
        }
        const screenHeight = Application.android.context.getResources().getDisplayMetrics().heightPixels;
        const height = typeof maxHeight === 'number' ? Utils.layout.toDevicePixels(maxHeight) : maxHeight.fraction * screenHeight;
        return height > 0 ? Math.round(Math.min(height, screenHeight)) : undefined;
    }

    /**
     * State of the behavior for the index of a detent: 1 detent = expanded, 2 = collapsed/expanded, 3 = collapsed/half expanded/expanded
     */
    /**
     * `largestUndimmedDetentIndex`: no dim at the undimmed detent and below it, the dim grows above it
     */
    updateDimForSlide(slideOffset: number) {
        const heights = this._detentHeights;
        if (this._undimmedIndex === undefined || !this._bottomSheetWindow || heights.length < 2 || slideOffset < 0) {
            return;
        }
        const min = heights[0];
        const max = heights[heights.length - 1];
        const undimmed = heights[Math.min(this._undimmedIndex, heights.length - 1)];
        const height = min + slideOffset * (max - min);
        const ratio = max > undimmed ? Math.min(1, Math.max(0, (height - undimmed) / (max - undimmed))) : 1;
        this._bottomSheetWindow.setDimAmount(this._baseDimAmount * ratio);
    }

    updateDimForState(state: number) {
        if (this._undimmedIndex === undefined || !this._bottomSheetWindow || this._detentCount === 0) {
            return;
        }
        const BSB = com.google.android.material.bottomsheet.BottomSheetBehavior;
        if (state === BSB.STATE_DRAGGING || state === BSB.STATE_SETTLING) {
            return;
        }
        const index = this.getBottomSheetDetentIndex();
        if (index >= 0) {
            this._bottomSheetWindow.setDimAmount(index <= this._undimmedIndex ? 0 : this._baseDimAmount);
        }
    }

    private stateForDetentIndex(index: number) {
        const BSB = com.google.android.material.bottomsheet.BottomSheetBehavior;
        const count = this._detentCount;
        if (count <= 1 || index >= count - 1) {
            return BSB.STATE_EXPANDED;
        }
        return index <= 0 ? BSB.STATE_COLLAPSED : BSB.STATE_HALF_EXPANDED;
    }

    setBottomSheetDetentIndex(index: number, animated = true) {
        const behavior = this._bottomSheetBehavior;
        if (!behavior || this._detentCount === 0) {
            return;
        }
        // setState animates
        behavior.setState(this.stateForDetentIndex(index));
    }

    setBottomSheetDragLocked(locked: boolean) {
        const behavior = this._bottomSheetBehavior;
        if (!behavior) {
            (this.parent as ViewWithBottomSheet)?.setBottomSheetDragLocked?.(locked);
            return;
        }
        behavior.setDraggable(!locked);
    }

    getBottomSheetDetentIndex() {
        const behavior = this._bottomSheetBehavior;
        if (!behavior || this._detentCount === 0) {
            return -1;
        }
        const BSB = com.google.android.material.bottomsheet.BottomSheetBehavior;
        switch (behavior.getState()) {
            case BSB.STATE_COLLAPSED:
                return this._detentCount > 1 ? 0 : -1;
            case BSB.STATE_HALF_EXPANDED:
                return 1;
            case BSB.STATE_EXPANDED:
                return this._detentCount - 1;
            default:
                return -1;
        }
    }

    /**
     * The natural height of the content: the laid out one is the sheet's, a content which stretches (a `*` row, a gesture root view) fills it.
     */
    measureContentHeight(parentHeight: number) {
        const content = this.nativeViewProtected;
        if (!content) {
            return parentHeight;
        }
        const width = content.getWidth() || (content.getParent() as android.view.View)?.getWidth() || 0;
        const { makeMeasureSpec, EXACTLY, UNSPECIFIED } = android.view.View.MeasureSpec;
        content.measure(makeMeasureSpec(width, EXACTLY), makeMeasureSpec(parentHeight, UNSPECIFIED));
        const measured = content.getMeasuredHeight();
        content.requestLayout();
        const params = content.getLayoutParams();
        const topMargin = params instanceof android.view.ViewGroup.MarginLayoutParams ? params.topMargin : 0;
        return measured > 0 ? measured + topMargin : content.getHeight() || parentHeight;
    }

    /**
     * Applies the `detents` option once the sheet is laid out (the available and the content heights are known).
     * With `estimatedParentHeight` it runs before the first layout, without the content height: the sheet is then laid out at its detent at once, and not at the
     * default height of a bottom sheet to move to its detent a moment later.
     */
    applyDetents(sheet: android.view.View, behavior: com.google.android.material.bottomsheet.BottomSheetBehavior<android.view.View>, options: BottomSheetOptions, estimatedParentHeight?: number) {
        const early = estimatedParentHeight !== undefined;
        const parentHeight = early ? estimatedParentHeight : (sheet.getParent() as any as android.view.View).getHeight();
        const contentHeight = early ? parentHeight : this.measureContentHeight(parentHeight);
        const resolve = (detent: BottomSheetDetent) => {
            let height: number;
            if (detent === 'large') {
                height = parentHeight;
            } else if (detent === 'medium') {
                height = parentHeight / 2;
            } else if (detent === 'content') {
                height = contentHeight;
            } else if (typeof detent === 'number') {
                height = Utils.layout.toDevicePixels(detent);
            } else {
                height = detent.fraction * parentHeight;
            }
            return Math.round(Math.min(height, parentHeight, this._maxHeightPx || parentHeight));
        };
        let detents = options.detents;
        if (detents.length > 3) {
            // collapsed, half expanded, expanded
            detents = [detents[0], detents[Math.floor(detents.length / 2)], detents[detents.length - 1]];
        }
        const heights = detents.map(resolve);
        const count = heights.length;
        const max = heights[count - 1];
        this._detentCount = count;
        this._detentHeights = heights;
        // the content can be smaller than the largest detent
        sheet.setMinimumHeight(max);
        // a content filling its parent (a `*` row) would still open full height
        behavior.setMaxHeight(max < parentHeight ? max : -1);
        behavior.setPeekHeight(heights[0]);
        if (count <= 2) {
            behavior.setFitToContents(true);
            behavior.setSkipCollapsed(count === 1);
        } else {
            behavior.setFitToContents(false);
            behavior.setExpandedOffset(parentHeight - max);
            behavior.setHalfExpandedRatio(Math.min(0.99, Math.max(0.01, heights[1] / parentHeight)));
            behavior.setSkipCollapsed(false);
        }
        if (options.skipCollapsed !== undefined) {
            behavior.setSkipCollapsed(options.skipCollapsed);
        }
        behavior.setState(this.stateForDetentIndex(options.initialDetentIndex || 0));
        this.updateDimForState(behavior.getState());
        if (this._keyboardLift > 0) {
            // the keyboard was up before the sheet was sized
            this.liftForKeyboard();
        }
        if (early) {
            return;
        }
        try {
            options.onDetentsMeasured?.(heights.map((height) => Math.round(Utils.layout.toDeviceIndependentPixels(height))));
        } catch (error) {
            // runs from a posted Runnable: do not let a listener error escape into the Java side
            console.error('ui-bottomsheet: onDetentsMeasured failed', error);
        }
    }

    /**
     * BottomSheetBehavior only follows a child which supports nested scrolling: RecyclerView (@nativescript-community/ui-collectionview) does,
     * the ScrollView and the ListView of NativeScript do not by default.
     * `trackingScrollView` is the id of the view to enable, else the scrollable views of the content are enabled.
     * A view with `bottomSheetNestedScrolling` set decides for itself.
     */
    enableNestedScrolling(sheet: android.view.View) {
        const trackingId = this._bottomSheetOptions?.trackingScrollView;
        const enable = (view: View) => {
            const native = view.nativeViewProtected;
            if (!(native instanceof android.view.View)) {
                return;
            }
            if (view.bottomSheetNestedScrolling === false) {
                androidx.core.view.ViewCompat.setNestedScrollingEnabled(native, false);
            } else if (
                view.bottomSheetNestedScrolling === true ||
                native instanceof android.widget.ScrollView ||
                native instanceof android.widget.AbsListView ||
                native instanceof android.webkit.WebView ||
                (trackingId && view.id === trackingId)
            ) {
                androidx.core.view.ViewCompat.setNestedScrollingEnabled(native, true);
            }
        };
        this.eachChildView(function visit(child: View) {
            enable(child);
            child.eachChildView(visit);
            return true;
        });
        enable(this);
        // the behavior finds its scrolling child when laid out
        sheet.requestLayout();
    }

    applyGrabber(fragment: com.nativescript.ui.bottomsheet.BottomSheetDialogFragment, sheet: android.view.View, overlaysContent: boolean) {
        // the fragment starts again when the app comes back: one handle only
        if (!(sheet as android.view.ViewGroup).findViewWithTag(GRABBER_TAG)) {
            const handle = new com.google.android.material.bottomsheet.BottomSheetDragHandleView(fragment.getActivity());
            handle.setTag(GRABBER_TAG);
            (sheet as android.view.ViewGroup).addView(handle, new android.widget.FrameLayout.LayoutParams(android.view.ViewGroup.LayoutParams.MATCH_PARENT, android.view.ViewGroup.LayoutParams.WRAP_CONTENT, android.view.Gravity.TOP));
        }
        if (overlaysContent) {
            return;
        }
        // the content starts below the handle
        const content = this.nativeViewProtected;
        const params = content?.getLayoutParams();
        if (params instanceof android.view.ViewGroup.MarginLayoutParams) {
            params.topMargin = Utils.layout.toDevicePixels(DRAG_HANDLE_MARGIN);
            content.setLayoutParams(params);
        }
    }

    /**
     * Writes `backgroundColor` and `grabberColor` on the native sheet. Material draws the sheet as a MaterialShapeDrawable (the rounded top) filled with the surface tone of the theme, and tints it:
     * the shape stays, only its fill changes, and the tint of the style is removed or it would be drawn over the new fill.
     */
    applyAppearance() {
        const sheet = this._bottomSheetView;
        const { backgroundColor, grabberColor } = this._appearance;
        if (!sheet || this._bottomSheetOptions?.transparent === true) {
            return;
        }
        try {
            if (grabberColor !== undefined) {
                const handle = (sheet as android.view.ViewGroup).findViewWithTag(GRABBER_TAG);
                if (handle instanceof android.widget.ImageView) {
                    handle.setImageTintList(android.content.res.ColorStateList.valueOf(toAndroidColor(grabberColor)));
                }
            }
            if (backgroundColor !== undefined) {
                const fill = toAndroidColor(backgroundColor);
                const background = sheet.getBackground();
                if (background instanceof com.google.android.material.shape.MaterialShapeDrawable) {
                    background.setFillColor(android.content.res.ColorStateList.valueOf(fill));
                    androidx.core.view.ViewCompat.setBackgroundTintList(sheet, null);
                } else {
                    sheet.setBackgroundColor(fill);
                    const opacity = this._bottomSheetOptions?.backgroundOpacity;
                    if (opacity) {
                        sheet.getBackground()?.setAlpha(opacity * 255);
                    }
                }
            }
        } catch (error) {
            console.error('ui-bottomsheet: appearance not applied', error);
        }
    }

    /**
     * The appearance is written now and once more when the layout that follows is done: Material and the library touch the background after the sheet is shown.
     */
    scheduleAppearance() {
        const sheet = this._bottomSheetView;
        if (!sheet || (this._appearance.backgroundColor === undefined && this._appearance.grabberColor === undefined)) {
            return;
        }
        this.applyAppearance();
        sheet.post(new java.lang.Runnable({ run: () => this.applyAppearance() }));
    }

    updateBottomSheetAppearance(appearance: BottomSheetAppearance) {
        if (!this._bottomSheetOptions) {
            // called from a view in the sheet
            (this.parent as ViewWithBottomSheet)?.updateBottomSheetAppearance?.(appearance);
            return;
        }
        if (appearance.backgroundColor !== undefined) {
            this._appearance.backgroundColor = appearance.backgroundColor;
        }
        if (appearance.grabberColor !== undefined) {
            this._appearance.grabberColor = appearance.grabberColor;
        }
        this.scheduleAppearance();
    }

    /**
     * `avoidKeyboard`: the keyboard height is read from the window insets reaching the sheet, on a view of our own (the sheet and its content keep their own inset listeners).
     * A window that still resizes for the keyboard (below API 35, or `adjustResize` without edge to edge) consumes the keyboard insets: the lift is then 0 and nothing is done.
     */
    setupKeyboardAvoidance(fragment: com.nativescript.ui.bottomsheet.BottomSheetDialogFragment, sheet: android.view.View) {
        const group = sheet as android.view.ViewGroup;
        if (group.findViewWithTag(KEYBOARD_TAG)) {
            // the fragment starts again when the app comes back
            return;
        }
        const compat = androidx.core.view.ViewCompat;
        const types = androidx.core.view.WindowInsetsCompat.Type;
        const watcher = new android.view.View(fragment.getActivity());
        watcher.setTag(KEYBOARD_TAG);
        group.addView(watcher, new android.widget.FrameLayout.LayoutParams(0, 0));
        const that = new WeakRef(this);
        compat.setOnApplyWindowInsetsListener(
            watcher,
            new androidx.core.view.OnApplyWindowInsetsListener({
                onApplyWindowInsets(_view, insets) {
                    const lift = Math.max(0, insets.getInsets(types.ime()).bottom - insets.getInsets(types.systemBars()).bottom);
                    that.get()?.onKeyboardLift(lift);
                    return insets;
                }
            })
        );
        // The content scrolls while the keyboard squeezes it (the focused field is brought into view while the sheet is still small) and a scroll view does not bring its offset back into range
        // when the sheet grows again: every layout does it, or the top of the content would stay scrolled out of a sheet that has the room.
        const scroller = this.nativeViewProtected instanceof android.widget.ScrollView ? (this.nativeViewProtected as android.widget.ScrollView) : null;
        if (scroller) {
            this._keyboardLayoutListener = new android.view.ViewTreeObserver.OnGlobalLayoutListener({
                onGlobalLayout() {
                    const child = scroller.getChildAt(0);
                    const room = scroller.getHeight() - scroller.getPaddingTop() - scroller.getPaddingBottom();
                    const end = child ? Math.max(0, child.getMeasuredHeight() - room) : 0;
                    if (scroller.getScrollY() > end) {
                        scroller.scrollTo(scroller.getScrollX(), end);
                    }
                }
            });
            scroller.getViewTreeObserver().addOnGlobalLayoutListener(this._keyboardLayoutListener);
        }
        compat.requestApplyInsets(watcher);
    }

    teardownKeyboardAvoidance() {
        this._keyboardLift = 0;
        try {
            const scroller = this.nativeViewProtected;
            if (this._keyboardLayoutListener && scroller instanceof android.view.View) {
                scroller.getViewTreeObserver().removeOnGlobalLayoutListener(this._keyboardLayoutListener);
            }
            const watcher = (this._bottomSheetView as android.view.ViewGroup)?.findViewWithTag(KEYBOARD_TAG);
            if (watcher) {
                androidx.core.view.ViewCompat.setOnApplyWindowInsetsListener(watcher, null);
            }
        } catch (error) {
            // the view is gone
        }
        this._keyboardLayoutListener = null;
    }

    onKeyboardLift(lift: number) {
        if (lift === this._keyboardLift) {
            return;
        }
        this._keyboardLift = lift;
        // the insets are dispatched during a layout pass: the sheet is sized after it
        this._bottomSheetView?.post(new java.lang.Runnable({ run: () => this.liftForKeyboard() }));
    }

    /**
     * The library sizes a sheet once, when its first layout is done: the peek height, the minimum height and the height cap come from the detents. The keyboard covers the bottom of the sheet and nothing
     * makes it taller (Material only pads it, on API 35+ where the window no longer resizes), so the content is squeezed and hides behind the keyboard. The content is on top of the sheet: a sheet that is
     * `lift` pixels taller, with the same bottom anchor, grows upward and carries it above the keyboard (a sheet at its cap keeps the cap, its scrollable content has the room above the padding).
     * Called with no keyboard it puts back the sizes of `applyDetents`. Without `detents` the heights are not known and nothing is done.
     */
    liftForKeyboard() {
        const sheet = this._bottomSheetView;
        const behavior = this._bottomSheetBehavior;
        const heights = this._detentHeights;
        const lift = this._keyboardLift;
        const coordinator = sheet?.getParent() as any as android.view.View;
        if (!sheet || !behavior || !heights?.length || !coordinator) {
            return;
        }
        try {
            const room = coordinator.getHeight();
            // the padding Material keeps under the content for the bars is missing from the heights: with the keyboard up the content would scroll by it
            const extra = lift > 0 ? Math.max(lift, sheet.getPaddingBottom()) : 0;
            const grown = Math.min(heights[heights.length - 1] + extra, room);
            sheet.setMinimumHeight(grown);
            behavior.setMaxHeight(grown < room ? grown : -1);
            // Material already adds the keyboard inset to the peek height: adding the lift too would put a collapsed sheet (3 detents) above the others
            behavior.setPeekHeight(Math.min(heights[0], room));
            if (heights.length === 3) {
                // the other stops are offsets from the top: the same lift keeps them above the collapsed one
                behavior.setHalfExpandedRatio(Math.min(0.99, Math.max(0.01, (heights[1] + lift) / room)));
                behavior.setExpandedOffset(room - Math.min(heights[2] + lift, room));
            }
        } catch (error) {
            console.error('ui-bottomsheet: sheet not lifted for the keyboard', error);
        }
    }

    applyCornerRadius(sheet: android.view.View, radius: number) {
        const background = sheet.getBackground();
        if (background instanceof com.google.android.material.shape.MaterialShapeDrawable) {
            const size = Utils.layout.toDevicePixels(radius);
            background.setShapeAppearanceModel(background.getShapeAppearanceModel().toBuilder().setTopLeftCornerSize(size).setTopRightCornerSize(size).build());
        }
    }
    protected _hideNativeBottomSheet(parent: View, whenClosedCallback: () => void) {
        // call whenClosedCallback first because dismiss will call another one (without result)
        whenClosedCallback();
        const manager = this._bottomSheetFragment.getFragmentManager();
        if (manager) {
            this._bottomSheetFragment.dismissAllowingStateLoss();
        }

        this._bottomSheetFragment = null;
    }

    protected _showNativeBottomSheet(parent: View, options: BottomSheetOptions) {
        this._bottomSheetOptions = options;
        this._appearance = { backgroundColor: options.backgroundColor, grabberColor: options.grabberColor };
        if (options.avoidKeyboard) {
            // a NativeScript layout pads its bottom by the keyboard insets, and the sheet already makes room for them: the content would be left with no room for its children
            this.androidOverflowEdge = 'bottom';
        }
        this._commonShowNativeBottomSheet(parent, options);
        try {
            options.onHandle?.(this.createBottomSheetHandle());
        } catch (error) {
            // the sheet is already registered: a throwing listener must not leave it half shown
            console.error('ui-bottomsheet: onHandle failed', error);
        }
        const that = new WeakRef(this);
        const domId = this._domId;
        const bottomSheetOptions: BottomSheetDataOptions = {
            owner: this,
            options,
            shownCallback: () => {
                this.bindingContext = fromObject(options.context);
                this._raiseShownBottomSheetEvent();
            },
            dismissCallback: () => this._onDismissBottomSheetCallback?.()
        };
        const dfListener = new com.nativescript.ui.bottomsheet.BottomSheetDialogFragment.BottomSheetDialogFragmentListener({
            onCreateDialog(fragment: com.nativescript.ui.bottomsheet.BottomSheetDialogFragment, savedInstanceState: android.os.Bundle): android.app.Dialog {
                const theme = fragment.getTheme();
                const dialogListener = new com.nativescript.ui.bottomsheet.BottomSheetDialog.BottomSheetDialogListener({
                    onDetachedFromWindow(dialog: com.nativescript.ui.bottomsheet.BottomSheetDialog) {
                        (dialog as any).nListener = null;
                    },

                    onBackPressed(dialog: com.nativescript.ui.bottomsheet.BottomSheetDialog) {
                        const sheetOptions = bottomSheetOptions.options;
                        if (sheetOptions?.dismissOnBackButton === false) {
                            sheetOptions.onDismissAttempt?.();
                            return true;
                        }
                        if (sheetOptions?.onWillDismiss && sheetOptions.onWillDismiss() === false) {
                            sheetOptions.onDismissAttempt?.();
                            return true;
                        }
                        const owner = that?.get();
                        if (!owner) {
                            return false;
                        }
                        const args = {
                            eventName: 'activityBackPressed',
                            object: owner,
                            activity: owner._context,
                            cancel: false
                        } as AndroidActivityBackPressedEventData;

                        // Fist fire application.android global event
                        Application.android.notify(args);
                        if (args.cancel) {
                            return true;
                        }

                        owner.notify(args);
                        if (!args.cancel) {
                            args.cancel = owner.onBackPressed();
                        }
                        return args.cancel;
                    }
                });
                const dialog = new com.nativescript.ui.bottomsheet.BottomSheetDialog(fragment.getActivity(), theme);
                dialog.setListener(dialogListener);
                (dialog as any).nListener = dialogListener;
                if (bottomSheetOptions.options) {
                    const creationOptions = bottomSheetOptions.options;
                    if (creationOptions.dismissOnBackgroundTap !== undefined) {
                        dialog.setCanceledOnTouchOutside(creationOptions.dismissOnBackgroundTap);
                    }
                    if (creationOptions.disableDimBackground === true) {
                        dialog.getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_DIM_BEHIND);
                    }
                    if (creationOptions.keepStatusBarStyle === true) {
                        // before the dialog is attached: material reads the style of the window then, to restore it when the sheet is under the status bar
                        const activityWindow = fragment.getActivity().getWindow();
                        const light = androidx.core.view.WindowCompat.getInsetsController(activityWindow, activityWindow.getDecorView()).isAppearanceLightStatusBars();
                        const dialogWindow = dialog.getWindow();
                        androidx.core.view.WindowCompat.getInsetsController(dialogWindow, dialogWindow.getDecorView()).setAppearanceLightStatusBars(light);
                    }
                }
                return dialog;
            },

            onCreateView(
                fragment: com.nativescript.ui.bottomsheet.BottomSheetDialogFragment,
                inflater: android.view.LayoutInflater,
                container: android.view.ViewGroup,
                savedInstanceState: android.os.Bundle
            ): android.view.View {
                const owner = that?.get();
                if (owner) {
                    owner._setupAsRootView(fragment.getActivity());
                    owner.parent = Application.getRootView();
                    owner._isAddedToNativeVisualTree = true;
                    const window = fragment.getDialog().getWindow();

                    if (bottomSheetOptions.options?.windowSoftInputMode !== undefined) {
                        window.setSoftInputMode(bottomSheetOptions.options?.windowSoftInputMode);
                    } else {
                        // the dialog seems to not follow the default activity softInputMode,
                        // thus set we set it here.
                        const activityMode = (owner._context as androidx.appcompat.app.AppCompatActivity).getWindow().getAttributes().softInputMode;
                        const LayoutParams = android.view.WindowManager.LayoutParams;
                        // avoidKeyboard: the window resizes where it can (adjustPan only shifts it), the state of the keyboard is the activity's
                        window.setSoftInputMode(bottomSheetOptions.options?.avoidKeyboard ? (activityMode & ~LayoutParams.SOFT_INPUT_MASK_ADJUST) | LayoutParams.SOFT_INPUT_ADJUST_RESIZE : activityMode);
                    }
                    return owner.nativeViewProtected;
                }
                return null;
            },

            onStart(fragment: com.nativescript.ui.bottomsheet.BottomSheetDialogFragment): void {
                const owner = that?.get();
                if (!owner) {
                    return;
                }
                const contentViewId = getId('design_bottom_sheet');
                const view = fragment.getDialog().findViewById(contentViewId);
                owner._bottomSheetView = view;
                const transparent = bottomSheetOptions.options?.transparent === true;
                if (transparent) {
                    // we need delay it just a bit or it wont work
                    setTimeout(() => {
                        view.setBackground(null);
                    }, 0);
                } else if (bottomSheetOptions.options?.backgroundOpacity) {
                    // we need delay it just a bit or it wont work
                    setTimeout(() => {
                        const backgroundDrawable = view.getBackground();
                        backgroundDrawable.setAlpha(bottomSheetOptions.options?.backgroundOpacity * 255);
                        view.setBackground(backgroundDrawable);
                    }, 0);
                }

                if (bottomSheetOptions.options?.ignoreBottomSafeArea) {
                    // the dialog window draws under the navigation bar: the content scrolls under the gesture bar, and pads its own bottom
                    androidx.core.view.WindowCompat.setDecorFitsSystemWindows(fragment.getDialog().getWindow(), false);
                }

                const navigationBarColor = bottomSheetOptions.options?.navigationBarColor;
                if (navigationBarColor !== undefined && owner._previousNavigationBarColor === undefined) {
                    // the fragment starts again when the app comes back: the first color is the one to restore
                    const activityWindow = fragment.getActivity().getWindow();
                    owner._previousNavigationBarColor = activityWindow.getNavigationBarColor();
                    activityWindow.setNavigationBarColor((navigationBarColor instanceof Color ? navigationBarColor : new Color(navigationBarColor)).android);
                }

                const behavior = com.google.android.material.bottomsheet.BottomSheetBehavior.from(view);
                // prevent hiding the bottom sheet by
                const dismissOnDraggingDownSheet = bottomSheetOptions.options?.dismissOnDraggingDownSheet !== false;
                behavior.setHideable(dismissOnDraggingDownSheet);

                const peekHeight = bottomSheetOptions.options?.detents?.length ? undefined : bottomSheetOptions.options?.peekHeight;
                if (peekHeight) {
                    behavior.setState(com.google.android.material.bottomsheet.BottomSheetBehavior.STATE_COLLAPSED);
                    behavior.setPeekHeight(Utils.layout.toDevicePixels(peekHeight));
                }
                if (!dismissOnDraggingDownSheet) {
                    // directly expand the bottom sheet after start
                    behavior.setState(com.google.android.material.bottomsheet.BottomSheetBehavior.STATE_EXPANDED);
                    // set to maximum possible value to prevent dragging the sheet between peek and expanded height
                    behavior.setPeekHeight(java.lang.Integer.MAX_VALUE);
                }
                const skipCollapsedState = bottomSheetOptions.options?.skipCollapsedState === true && !bottomSheetOptions.options?.detents?.length;
                if (skipCollapsedState) {
                    // directly expand the bottom sheet after start
                    behavior.setState(com.google.android.material.bottomsheet.BottomSheetBehavior.STATE_EXPANDED);
                    // disable peek/collapsed state
                    behavior.setSkipCollapsed(true);
                }

                const maxHeightPx = owner.resolveMaxHeight(bottomSheetOptions.options?.maxHeight);
                owner._maxHeightPx = maxHeightPx;
                if (maxHeightPx) {
                    // before the first layout: the content is measured with the cap
                    behavior.setMaxHeight(maxHeightPx);
                }
                const skipCollapsed = bottomSheetOptions.options?.skipCollapsed;
                if (skipCollapsed !== undefined) {
                    behavior.setSkipCollapsed(skipCollapsed);
                }

                owner._bottomSheetBehavior = behavior;
                const window = fragment.getDialog().getWindow();
                owner._bottomSheetWindow = window;
                const requestedDim = bottomSheetOptions.options?.dimAmount;
                const dimAmount = bottomSheetOptions.options?.disableDimBackground === true || typeof requestedDim !== 'number' || isNaN(requestedDim) ? undefined : requestedDim;
                if (dimAmount !== undefined) {
                    window.addFlags(android.view.WindowManager.LayoutParams.FLAG_DIM_BEHIND);
                    window.setDimAmount(Math.min(1, Math.max(0, dimAmount)));
                }
                owner._baseDimAmount = dimAmount !== undefined ? window.getAttributes().dimAmount : window.getAttributes().dimAmount || 0.32;
                owner._undimmedIndex = bottomSheetOptions.options?.largestUndimmedDetentIndex;
                const sheetOptions = bottomSheetOptions.options;
                if (!sheetOptions?.canTouchBehind && (sheetOptions?.onWillDismiss || sheetOptions?.onDismissAttempt)) {
                    // the tap outside is handled here to call onWillDismiss/onDismissAttempt
                    const touchOutside = (view.getParent() as any as android.view.View).findViewById(getId('touch_outside'));
                    touchOutside?.setOnClickListener(
                        new android.view.View.OnClickListener({
                            onClick: () => {
                                if (sheetOptions.dismissOnBackgroundTap !== false && sheetOptions.onWillDismiss?.() !== false) {
                                    fragment.getDialog().cancel();
                                } else {
                                    sheetOptions.onDismissAttempt?.();
                                }
                            }
                        })
                    );
                }
                // the scrollable content (ScrollView, ListView, CollectionView...) must take part in the nested scrolling to be scrolled before the sheet
                owner.enableNestedScrolling(view);
                owner._onDetentChange = bottomSheetOptions.options?.onDetentChange;
                if (bottomSheetOptions.options?.detents?.length) {
                    // the height of a detent that does not depend on the content is known now: the sheet is laid out at it the first time
                    const windowHeight = fragment.getActivity()?.getWindow()?.getDecorView()?.getHeight();
                    if (windowHeight > 0 && !bottomSheetOptions.options.detents.includes('content')) {
                        owner.applyDetents(view, behavior, bottomSheetOptions.options, windowHeight);
                    }
                    // once laid out
                    view.post(
                        new java.lang.Runnable({
                            run: () => {
                                owner.applyDetents(view, behavior, bottomSheetOptions.options);
                            }
                        })
                    );
                }
                if (bottomSheetOptions.options?.grabber !== false) {
                    owner.applyGrabber(fragment, view, bottomSheetOptions.options?.grabberOverlaysContent === true);
                }
                if (bottomSheetOptions.options?.clipToShape) {
                    // the outline follows the rounded background of the sheet
                    view.setClipToOutline(true);
                }
                if (bottomSheetOptions.options?.cornerRadius !== undefined) {
                    // the background is set after the start
                    setTimeout(() => owner.applyCornerRadius(view, bottomSheetOptions.options.cornerRadius), 0);
                }
                if (bottomSheetOptions.options?.avoidKeyboard) {
                    owner.setupKeyboardAvoidance(fragment, view);
                }
                // after the grabber is added; the background is set after the start
                owner.scheduleAppearance();
                setTimeout(() => owner.applyAppearance(), 0);

                const onChangeState = bottomSheetOptions.options?.onChangeState;
                if (onChangeState || bottomSheetOptions.options?.onDetentChange || bottomSheetOptions.options?.largestUndimmedDetentIndex !== undefined) {
                    const changeStateBottomSheet = new ChangeStateBottomSheet(that);
                    behavior.addBottomSheetCallback(changeStateBottomSheet);
                    that?.get()?._onChangeStateBottomSheetCallback?.(changeStateBottomSheet.getStateBottomSheetFromBottomSheetBehavior(behavior.getState()));
                }

                if (owner && !owner.isLoaded) {
                    owner.callLoaded();
                }

                if (bottomSheetOptions.options.canTouchBehind) {
                    // necessary for smooth movement of the back page
                    fragment.getDialog().getWindow().setFlags(android.view.WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE, android.view.WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE);
                    const coordinator = view.getParent();
                    if (coordinator instanceof android.view.View) {
                        coordinator.findViewById(getId('touch_outside')).setOnTouchListener(
                            new android.view.View.OnTouchListener({
                                onTouch(view, event) {
                                    const forwardedEvent = android.view.MotionEvent.obtain(event);
                                    forwardedEvent.setLocation(event.getRawX(), event.getRawY());
                                    try {
                                        fragment.getActivity().dispatchTouchEvent(forwardedEvent);
                                    } finally {
                                        forwardedEvent.recycle();
                                    }
                                    return false;
                                }
                            })
                        );
                    }
                }

                bottomSheetOptions.shownCallback();
            },

            onDismiss(fragment: com.nativescript.ui.bottomsheet.BottomSheetDialogFragment, dialog: android.content.DialogInterface): void {
                const owner = that?.get();
                if (owner) {
                    owner.teardownKeyboardAvoidance();
                    // the native sheet is gone: do not keep it alive through the view
                    owner._bottomSheetView = null;
                    owner._bottomSheetCloseIgnore = true;
                    if (owner._previousNavigationBarColor !== undefined) {
                        fragment.getActivity()?.getWindow().setNavigationBarColor(owner._previousNavigationBarColor);
                        owner._previousNavigationBarColor = undefined;
                    }
                }
                bottomSheetOptions.dismissCallback();
            },

            onDestroy(fragment: com.nativescript.ui.bottomsheet.BottomSheetDialogFragment): void {
                (df as any).nListener = null;
                const owner = that?.get();
                if (owner) {
                    owner._bottomSheetCloseIgnore = false;
                    owner._bottomSheetClosed();
                }
            }
        });
        const df = new com.nativescript.ui.bottomsheet.BottomSheetDialogFragment();
        df.setListener(dfListener);
        (df as any).nListener = dfListener;
        this._bottomSheetFragment = df;
        this._raiseShowingBottomSheetEvent();
        //@ts-ignore
        df.show(parent._getRootFragmentManager(), domId.toString());
    }
}

let mixinInstalled = false;
export function overrideBottomSheet() {
    applyMixins(View, [ViewWithBottomSheetBase, ViewWithBottomSheet]);
}
export function install() {
    if (!mixinInstalled) {
        mixinInstalled = true;
        // overridePage();
        overrideBottomSheet();
    }
}
