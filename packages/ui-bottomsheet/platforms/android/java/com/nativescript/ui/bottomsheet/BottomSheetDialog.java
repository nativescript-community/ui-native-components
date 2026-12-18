package com.nativescript.ui.bottomsheet;

import android.content.Context;
import android.os.Build;
import android.view.ViewGroup;
import android.view.View;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;

import androidx.annotation.RequiresApi;

public class BottomSheetDialog extends com.google.android.material.bottomsheet.BottomSheetDialog {
    public interface BottomSheetDialogListener {
        boolean onBackPressed(BottomSheetDialog dialog);

        void onDetachedFromWindow(BottomSheetDialog dialog);
    }

    BottomSheetDialogListener listener;
    private boolean cancelable = true;
    private OnBackInvokedCallback backInvokedCallback;

    public BottomSheetDialog(Context context, int themeResId) {
        super(context, themeResId);
    }

    public void setListener(BottomSheetDialogListener listener) {
        this.listener = listener;
    }

    @Override
    public void onBackPressed() {
        if (listener == null || !listener.onBackPressed(this)) {
            super.onBackPressed();
        }
    }

    @Override
    public void setCancelable(boolean cancelable) {
        super.setCancelable(cancelable);
        this.cancelable = cancelable;
    }

    // From API 33 Material registers its own back callback (predictive back) and
    // Dialog.onBackPressed is never called. A callback with overlay priority takes
    // precedence over it and lets the listener decide first, like onBackPressed.
    @Override
    protected void onStart() {
        super.onStart();
        if (Build.VERSION.SDK_INT >= 33) {
            registerBackInvokedCallback();
        }
    }

    @Override
    protected void onStop() {
        if (Build.VERSION.SDK_INT >= 33) {
            unregisterBackInvokedCallback();
        }
        super.onStop();
    }

    @RequiresApi(33)
    private void registerBackInvokedCallback() {
        if (backInvokedCallback != null) {
            return;
        }
        backInvokedCallback = this::onBackInvoked;
        getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_OVERLAY, backInvokedCallback);
    }

    @RequiresApi(33)
    private void unregisterBackInvokedCallback() {
        if (backInvokedCallback != null) {
            getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback(backInvokedCallback);
            backInvokedCallback = null;
        }
    }

    @RequiresApi(33)
    private void onBackInvoked() {
        if (listener != null && listener.onBackPressed(this)) {
            return;
        }
        if (cancelable) {
            // not consumed: let Material hide the sheet with its own back handling
            getBehavior().handleBackInvoked();
        }
    }

    public void onDetachedFromWindow() {
        super.onDetachedFromWindow();
        if (listener != null) {
            listener.onDetachedFromWindow(this);
        }
    }

}