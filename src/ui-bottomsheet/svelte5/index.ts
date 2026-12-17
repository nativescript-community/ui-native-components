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
        }
    }
}

export interface SvelteShowBottomSheetOptions<U> extends Omit<BottomSheetOptions, 'view'> {
    view: PageSpec<U>;
    parent?: NativeViewElementNode<View> | View;
    props?: U;
}
export { resolveComponentElement, type ComponentInstanceInfo };

const modalStack: ComponentInstanceInfo[] = [];

export function showBottomSheet<T = any, U = any>(modalOptions: SvelteShowBottomSheetOptions<U>): Promise<T> {
    const { view, parent, props = {}, ...options } = modalOptions;
    // Get this before any potential new frames are created by component below
    const modalLauncher: View = (parent && (parent instanceof View ? parent : parent.nativeView)) || Frame.topmost().currentPage;

    const componentInstanceInfo = resolveComponentElement(view, props);
    let modalView: View = componentInstanceInfo.element.nativeView;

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
            modalView._tearDownUI();
            componentInstanceInfo.viewInstance.unmount(); // don't let an exception in unmount kill the promise callback
        };
        try {
            modalLauncher.showBottomSheet({ view: modalView, ...options, context: {}, closeCallback });
            modalStack.push(componentInstanceInfo);
        } catch (err) {
            reject(err);
        }
    });
}

export function closeBottomSheet(result?: any): void {
    const modalPageInstanceInfo = modalStack[modalStack.length - 1];
    if (modalPageInstanceInfo) {
        (modalPageInstanceInfo.element.nativeView as any).closeBottomSheet(result);
    }
}
export function isBottomSheetOpened() {
    return modalStack.length > 0;
}
