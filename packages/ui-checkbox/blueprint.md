{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-checkbox-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-checkbox-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `MaterialCheckBox` | `UIButton` + SF Symbols |

## Installation

```bash
npm install @nativescript-community/ui-checkbox
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<CheckBox text="Select all" checked="true" indeterminate="false" checkedChange="{{ onChange }}" />
```

## Svelte 5

With `@nativescript-community/svelte-native` >= 5 (not a dependency of this package), one import registers `<checkbox>` and brings its typings for svelte-check:

```ts
import { register } from '@nativescript-community/ui-checkbox/svelte5';
register(); // the plugin is only loaded when the tag is used
```

To use another tag name, register it yourself and type it with the exported `CheckBoxAttributes`, in any `.ts` file of the app:

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { CheckBoxAttributes } from '@nativescript-community/ui-checkbox/svelte5';

registerNativeViewElement('mycheckbox', () => require('@nativescript-community/ui-checkbox').CheckBox);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            mycheckbox: CheckBoxAttributes;
        }
    }
}
```

The registration ignores the case of the name, but the typings are looked up with the name as written in the template: declare the key as you write the tag (`mycheckbox`, a `<myCheckbox>` tag would not be typed).

## API

| Property | |
|---|---|
| `text` | label |
| `checked`, `indeterminate` | state. A tap clears `indeterminate` |
| `checkedColor` (CSS `checked-color`) | color of the checked box |
| event `checkedChange` | raised when the user toggles |

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
