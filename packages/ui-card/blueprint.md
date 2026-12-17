{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-card-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-card-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `MaterialCardView` (elevated, filled, outlined) | a grouped rounded surface (`secondarySystemBackground`), no elevation, no glass |

## Installation

```bash
npm install @nativescript-community/ui-card
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<Card variant="outlined">
    <StackLayout padding="16">
        <Label text="Title" fontWeight="bold" />
        <Label text="Content" />
    </StackLayout>
</Card>
```
A card has one child: put a layout in it.

## API

| Property | |
|---|---|
| `variant` | `elevated` (default), `filled`, `outlined` |
| `background-color`, `border-width`, `border-color`, `border-radius` | apply to the card. Defaults: 12 radius (Android), 16 (iOS) |
| `elevation`, `rippleColor` | Android only (see `installMixins` of `ui-core`) |

## Svelte 5

One import registers `<uicard>` (the card is only loaded when the tag is used) and types its attributes for svelte-check:

```ts
import { register } from '@nativescript-community/ui-card/svelte5';
register();
```

For another tag name, register it and type it in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { UICardAttributes } from '@nativescript-community/ui-card/svelte5';

registerNativeViewElement('fancycard', () => require('@nativescript-community/ui-card').Card);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            fancycard: UICardAttributes;
        }
    }
}
```

Write the tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked). Needs `@nativescript-community/svelte-native` 5 in the app.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
