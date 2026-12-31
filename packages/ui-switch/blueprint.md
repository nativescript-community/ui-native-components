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

Same API as the core `Switch`, plus:

| Property / event | | |
|---|---|---|
| `onBackgroundColor` | track color when on | both |
| `controlled` | the switch never changes `checked` by itself: a tap fires `toggle`, the thumb stays, and the owner accepts by setting `checked` | both |
| `toggle` | fired when the person toggles the switch (`value` is the requested state), never when `checked` is set from code | both |
| `checkedTrackColor`, `uncheckedTrackColor` | track color per state | Android |
| `checkedTrackOutlineColor`, `uncheckedTrackOutlineColor` | track outline color per state | Android |
| `checkedThumbColor`, `uncheckedThumbColor` | thumb color per state | Android |
| `thumbIcon`, `thumbIconColor` | icon in the thumb while on (an `ImageSource`, `res://name` or a file path) | Android |

A color that is not set keeps the Material look, and so do the disabled states.

```xml
<Switch checked="false" controlled="true" toggle="onToggle"
        checkedTrackColor="#6750a4" uncheckedTrackOutlineColor="#79747e" thumbIcon="res://ic_check" />
```

```ts
function onToggle(event: SwitchToggleEventData) {
    // the switch has not moved: accept the change, or leave `saved` as it is to refuse it
    save(event.value).then(() => (saved = event.value));
}
```

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
