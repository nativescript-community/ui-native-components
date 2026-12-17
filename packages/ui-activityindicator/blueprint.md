{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-activityindicator-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-activityindicator-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `CircularProgressIndicator` (Material 3) | `UIActivityIndicatorView` |

## Installation

```bash
npm install @nativescript-community/ui-activityindicator
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<ActivityIndicator busy="true" width="48" height="48" />
```

## Svelte 5

With `@nativescript-community/svelte-native` >= 5 (not a dependency of this package), one import registers `<activityIndicator>` and brings its typings for svelte-check:

```ts
import { register } from '@nativescript-community/ui-activityindicator/svelte5';
register(); // the plugin is only loaded when the tag is used
```

To use another tag name, register it yourself and type it with the exported `ActivityIndicatorAttributes`, in any `.ts` file of the app:

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { ActivityIndicatorAttributes } from '@nativescript-community/ui-activityindicator/svelte5';

registerNativeViewElement('myspinner', () => require('@nativescript-community/ui-activityindicator').ActivityIndicator);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            myspinner: ActivityIndicatorAttributes;
        }
    }
}
```

The registration ignores the case of the name, but the typings are looked up with the name as written in the template: declare the key as you write the tag (`myspinner`, a `<mySpinner>` tag would not be typed).

## API

| Property | |
|---|---|
| `busy` | shows and animates the indicator (core property) |
| `indeterminate`, `value`, `maxValue` | determinate mode (Android) |
| `color` | color of the indicator |

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
