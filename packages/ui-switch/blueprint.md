{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-switch-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-switch-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `MaterialSwitch` | `UISwitch` |

## Installation

```bash
npm install @nativescript-community/ui-switch
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<Switch checked="true" onBackgroundColor="#6750a4" />
```

## Svelte 5

With `@nativescript-community/svelte-native` >= 5 (not a dependency of this package), one import registers `<switch>` and brings its typings for svelte-check:

```ts
import { register } from '@nativescript-community/ui-switch/svelte5';
register(); // the plugin is only loaded when the tag is used
```

To use another tag name, register it yourself and type it with the exported `SwitchAttributes`, in any `.ts` file of the app:

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { SwitchAttributes } from '@nativescript-community/ui-switch/svelte5';

registerNativeViewElement('myswitch', () => require('@nativescript-community/ui-switch').Switch);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            myswitch: SwitchAttributes;
        }
    }
}
```

The registration ignores the case of the name, but the typings are looked up with the name as written in the template: declare the key as you write the tag (`myswitch`, a `<mySwitch>` tag would not be typed).

Svelte 5 reads an attribute starting with `on` as an event handler: `onBackgroundColor="#6750a4"` is a compile error, set it from the script instead.

## API

Same API as the core `Switch`, plus `onBackgroundColor` (track color when on).

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
