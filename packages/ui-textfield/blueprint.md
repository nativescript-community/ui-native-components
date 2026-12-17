{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-textfield-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-textfield-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `TextInputLayout` (Material 3) | `UITextField` |

## Installation

```bash
npm install @nativescript-community/ui-textfield
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<TextField hint="Email" variant="outline" helper="we never share it" keyboardType="email" />
```

## API

| Property | |
|---|---|
| `variant` | `filled`, `outline`, `underline`, `none` (Android) |
| `helper`, `helperColor`, `error`, `errorColor`, `counterMaxLength`, `floating`, `strokeColor`... | Material only (Android), no-op on iOS |
| `digits`, `secureWithoutAutofill`, `closeOnReturn`, `requestFocus()`, `clearFocus()` | both platforms |
| `formattedHint` | spans for the hint. Android: the floating label is plain text, use `floating="false"` for the spans. Uses `@nativescript-community/text` when installed (optional) |
| `formattedText` | spans for the content (core property) |

## Svelte 5

One import registers `<textfield>` (in place of the core one) and `<uitextfield>` (the text field is only loaded when a tag is used) and types their attributes for svelte-check:

```ts
import { register } from '@nativescript-community/ui-textfield/svelte5';
register();
```

For another tag name, register it and type it in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { UITextFieldAttributes } from '@nativescript-community/ui-textfield/svelte5';

registerNativeViewElement('fancyfield', () => require('@nativescript-community/ui-textfield').TextField);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            fancyfield: UITextFieldAttributes;
        }
    }
}
```

Write the tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked). Needs `@nativescript-community/svelte-native` 5 in the app.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
