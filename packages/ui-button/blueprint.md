{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-button-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-button-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `MaterialButton` | `UIButton.Configuration` |

## Installation

```bash
npm install @nativescript-community/ui-button
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<Button text="Save" variant="contained" />
<Button text="Delete" role="destructive" />
<Button variant="glass" src="sys://square.and.arrow.up" />
```

## API

| Property | |
|---|---|
| `variant` | Material: `contained`, `flat`, `outline`, `text`. iOS: `prominentGlass`, `glass`, `clearGlass`, `prominentClearGlass`, `filled`, `tinted`, `gray`, `plain`, `bordered`, `borderedTinted`, `borderedProminent`, `borderless`. Each platform maps the names of the other |
| `role` | `normal`, `primary`, `destructive`, `cancel` |
| `src` / `imageSource` | icon: file, resource, url, `font://` or `sys://` (SF Symbol, iOS). On Android `res://` |
| `busy` | shows a spinner and disables the button |
| `elevation`, `rippleColor`, `shape`... | Material only (Android), ignored on iOS |

## Svelte 5

One import registers `<uibutton>` and `<mdbutton>` (the button is only loaded when a tag is used) and types their attributes for svelte-check:

```ts
import { register } from '@nativescript-community/ui-button/svelte5';
register();
```

For another tag name, register it and type it in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { UIButtonAttributes } from '@nativescript-community/ui-button/svelte5';

registerNativeViewElement('fancybutton', () => require('@nativescript-community/ui-button').Button);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            fancybutton: UIButtonAttributes;
        }
    }
}
```

Write the tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked). Needs `@nativescript-community/svelte-native` 5 in the app.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
