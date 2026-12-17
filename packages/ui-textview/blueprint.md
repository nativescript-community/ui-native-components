{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-textview-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-textview-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `TextInputLayout` (Material 3) | `UITextView` |

## Installation

```bash
npm install @nativescript-community/ui-textview
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<TextView hint="Message" variant="outline" counterMaxLength="100" height="120" />
```

## API

Same properties as `ui-textfield` (variant, helper, error, counter... on Android only).

Also:

- `blur()`: removes the focus and hides the keyboard.
- `isScrollEnabled` (Android): when `false` the text view ignores the touches (no scroll, no selection), for a parent that takes the touch (a sheet dragged from the text).
- `touch` events and gestures work on the text itself on Android.
- Read-only text (`editable="false"`) stays selectable. With the Akylas fork of `@nativescript/core`, `selectable="false"` turns it off.

## Svelte 5

One import registers `<textview>` (in place of the core one) and `<uitextview>` (the text view is only loaded when a tag is used) and types their attributes for svelte-check:

```ts
import { register } from '@nativescript-community/ui-textview/svelte5';
register();
```

For another tag name, register it and type it in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { UITextViewAttributes } from '@nativescript-community/ui-textview/svelte5';

registerNativeViewElement('fancytext', () => require('@nativescript-community/ui-textview').TextView);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            fancytext: UITextViewAttributes;
        }
    }
}
```

Write the tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked). Needs `@nativescript-community/svelte-native` 5 in the app.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
