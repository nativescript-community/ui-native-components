{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-slider-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-slider-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `Slider` | `UISlider` |

## Installation

```bash
npm install @nativescript-community/ui-slider
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<Slider value="40" minValue="0" maxValue="100" stepSize="10" trackFillColor="#6750a4" />
```

## Svelte 5

With `@nativescript-community/svelte-native` >= 5 (not a dependency of this package), one import registers `<slider>` (replacing the svelte-native one) and brings its typings for svelte-check:

```ts
import { register } from '@nativescript-community/ui-slider/svelte5';
register(); // the plugin is only loaded when the tag is used
```

To use another tag name, register it yourself and type it with the exported `SliderAttributes`, in any `.ts` file of the app:

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { SliderAttributes } from '@nativescript-community/ui-slider/svelte5';

registerNativeViewElement('myslider', () => require('@nativescript-community/ui-slider').Slider);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            myslider: SliderAttributes;
        }
    }
}
```

The registration ignores the case of the name, but the typings are looked up with the name as written in the template: declare the key as you write the tag (`myslider`, a `<mySlider>` tag would not be typed).

## API

| Property | |
|---|---|
| `value`, `minValue`, `maxValue` | core properties |
| `stepSize` | snaps the value |
| `trackFillColor`, `trackBackgroundColor`, `thumbColor` | colors |

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
