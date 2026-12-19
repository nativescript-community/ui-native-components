import { BottomSheetOptions } from '../index';
import { Frame, View } from '@nativescript/core';
import { NativeViewElementNode, createElement } from '@nativescript-community/svelte-native/dom';
import { PageSpec } from '@nativescript-community/svelte-native/dom/navigation';

declare module '@nativescript/core/ui/core/view' {
    interface View {
        closeBottomSheet(...args: any): void;
        showBottomSheet(options: BottomSheetOptions): View;
    }
}

export interface SvelteShowBottomSheetOptions<U> extends Omit<BottomSheetOptions, 'view'> {
    view: PageSpec<U>;
    parent?: NativeViewElementNode<View> | View;
    props?: U;
}
interface ComponentInstanceInfo {
    element: NativeViewElementNode<View>;
    viewInstance: SvelteComponent;
}

// `closed` resolves when the sheet is gone: another one can be shown then
interface ModalInfo extends ComponentInstanceInfo {
    closed: Promise<void>;
}

const modalStack: ModalInfo[] = [];

export function resolveComponentElement<T>(viewSpec: typeof SvelteComponent<T>, props?: any): ComponentInstanceInfo {
    const dummy = createElement('fragment', window.document as any);
    const viewInstance = new viewSpec({ target: dummy, props });
    const element = dummy.firstElement() as NativeViewElementNode<View>;
    return { element, viewInstance };
}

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
            componentInstanceInfo.viewInstance.$destroy(); // don't let an exception in destroy kill the promise callback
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
