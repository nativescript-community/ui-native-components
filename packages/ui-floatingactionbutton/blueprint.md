{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-floatingactionbutton-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-floatingactionbutton-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `FloatingActionButton` | `UIButton.Configuration` |

## Installation

```bash
npm install @nativescript-community/ui-floatingactionbutton
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<FloatingActionButton src="res://ic_add" size="normal" />
```

## API

| Property | |
|---|---|
| `src` / `imageSource` | icon (`sys://` SF Symbol on iOS) |
| `size` | `mini`, `normal`, `auto`. Android: `fabSize`, `fabCustomSize` |
| `variant` | iOS button variants, default `prominentGlass` |
| `expanded`, `show()`, `hide()` | |
| `hideOnScroll`, `shrinkOnScroll` | the scrolling view (collectionview...): `hideOnScroll` hides the button when the content scrolls down, `shrinkOnScroll` collapses an extended button to its icon (Android) and extends it again when scrolling up or at the top |
| `color`, `elevation`, `rippleColor` | Material only (Android) |

## Svelte 5

One import registers `<uifloatingactionbutton>` (the button is only loaded when the tag is used) and types its attributes for svelte-check:

```ts
import { register } from '@nativescript-community/ui-floatingactionbutton/svelte5';
register();
```

For another tag name, register it and type it in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { UIFloatingActionButtonAttributes } from '@nativescript-community/ui-floatingactionbutton/svelte5';

registerNativeViewElement('fancyfab', () => require('@nativescript-community/ui-floatingactionbutton').FloatingActionButton);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            fancyfab: UIFloatingActionButtonAttributes;
        }
    }
}
```

Write the tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked). Needs `@nativescript-community/svelte-native` 5 in the app.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
