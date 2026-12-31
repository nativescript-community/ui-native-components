// Svelte 5 binding, for @nativescript-community/svelte-native >= 5. The Svelte 4 one is in ../svelte.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { BottomSheetOptions, type ShownBottomSheetData } from '../index';
import { Frame, View } from '@nativescript/core';
import { NativeViewElementNode, resolveComponentElement, type ComponentInstanceInfo, type PageSpec } from '@nativescript-community/svelte-native/dom';

declare module '@nativescript/core/ui/core/view' {
    interface View {
        closeBottomSheet(...args: any): void;
        showBottomSheet(options: BottomSheetOptions): View;
    }
}

// the bottom sheet attributes of any view, for svelte-check: the app only has to import this binding to get them.
declare global {
    namespace svelteNative.JSX {
        interface ViewAttributes {
            /** sets the element as the `bottomSheet` property of its parent (the persistent bottom sheet layout) */
            'prop:bottomSheet'?: unknown;
            /** the bottom sheet of this view is closed */
            'on:closedBottomSheet'?: (args: ShownBottomSheetData) => void;
            /** (Android) whether this view takes part in the nested scrolling of the bottom sheet it is in; `false` for a scroll view that has nothing to scroll, so the sheet can be dragged from its content */
            bottomSheetNestedScrolling?: boolean;
        }
    }
}

export interface SvelteShowBottomSheetOptions<U> extends Omit<BottomSheetOptions, 'view'> {
    view: PageSpec<U>;
    parent?: NativeViewElementNode<View> | View;
    props?: U;
}
export { resolveComponentElement, type ComponentInstanceInfo };

// `closed` resolves when the sheet is gone: another one can be shown then
interface ModalInfo extends ComponentInstanceInfo {
    closed: Promise<void>;
}

const modalStack: ModalInfo[] = [];

export function showBottomSheet<T = any, U = any>(modalOptions: SvelteShowBottomSheetOptions<U>): Promise<T> {
    const { view, parent, props = {}, ...options } = modalOptions;
    // Get this before any potential new frames are created by component below
    const modalLauncher: View = (parent && (parent instanceof View ? parent : parent.nativeView)) || Frame.topmost().currentPage;

    const componentInstanceInfo = resolveComponentElement(view, props);
    let modalView: View = componentInstanceInfo.element.nativeView;
    let markClosed: () => void;
    const modalInfo: ModalInfo = { ...componentInstanceInfo, closed: new Promise((resolve) => (markClosed = resolve)) };

    return new Promise(async (resolve, reject) => {
        let resolved = false;
        const closeCallback = (result: T) => {
            if (resolved) return;
            resolved = true;
            if (options.closeCallback) {
                options.closeCallback(result,componentInstanceInfo.viewInstance);
            }
            modalStack.pop();
            resolve(result);
            markClosed();
            modalView._tearDownUI();
            componentInstanceInfo.viewInstance.unmount(); // don't let an exception in unmount kill the promise callback
        };
        try {
            modalLauncher.showBottomSheet({ view: modalView, ...options, context: {}, closeCallback });
            modalStack.push(modalInfo);
        } catch (err) {
            reject(err);
        }
    });
}

/** Closes the sheet on top. The promise resolves when it is gone: on iOS another sheet can only be presented then. */
export function closeBottomSheet(result?: any): Promise<void> {
    const modalInfo = modalStack[modalStack.length - 1];
    if (!modalInfo) {
        return Promise.resolve();
    }
    (modalInfo.element.nativeView as any).closeBottomSheet(result);
    return modalInfo.closed;
}
export function isBottomSheetOpened() {
    return modalStack.length > 0;
}
