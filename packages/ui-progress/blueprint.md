{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-progress-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-progress-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `LinearProgressIndicator` | `UIProgressView` / `UIActivityIndicatorView` |

## Installation

```bash
npm install @nativescript-community/ui-progress
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<Progress value="60" maxValue="100" progressColor="#6750a4" />
<Progress indeterminate="true" busy="true" />
```

## Svelte 5

With `@nativescript-community/svelte-native` >= 5 (not a dependency of this package), one import registers `<progress>` and brings its typings for svelte-check:

```ts
import { register } from '@nativescript-community/ui-progress/svelte5';
register(); // the plugin is only loaded when the tag is used
```

To use another tag name, register it yourself and type it with the exported `ProgressAttributes`, in any `.ts` file of the app:

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { ProgressAttributes } from '@nativescript-community/ui-progress/svelte5';

registerNativeViewElement('myprogress', () => require('@nativescript-community/ui-progress').Progress);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            myprogress: ProgressAttributes;
        }
    }
}
```

The registration ignores the case of the name, but the typings are looked up with the name as written in the template: declare the key as you write the tag (`myprogress`, a `<myProgress>` tag would not be typed).

## API

| Property | |
|---|---|
| `value`, `maxValue` | core properties |
| `indeterminate`, `busy` | indeterminate mode. iOS swaps the bar for a spinner |
| `progressColor`, `progressBackgroundColor` (CSS `progress-color`, `progress-background-color`) | colors |
| `trackCornerRadius` | Android |
| `trackGap` (CSS `track-gap`) | Android: the gap between the indicator and the track, `4` by default when `wavy` so the track does not show behind the wave |
| `wavy` | Android (Material 3 Expressive): a wavy indicator. No effect on iOS, so one value works for both |

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
