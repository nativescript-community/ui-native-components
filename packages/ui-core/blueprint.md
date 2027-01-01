{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

Shared base classes and helpers of the other `ui-*` packages: it draws nothing itself, see their screenshots.

{{ template:toc }}

| Android | iOS |
|---|---|
| Material 3 theme colors | UIKit helpers |

## Installation

```bash
npm install @nativescript-community/ui-core
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```ts
import { installMixins } from '@nativescript-community/ui-core';
installMixins(); // adds the Material only properties to every View: elevation, rippleColor, shape...
```

## API

| Export | |
|---|---|
| `installMixins()`, `themer` | Material only view properties (no-op on iOS) and the theme colors |
| `cssProperty` | decorator to declare CSS properties |
| `elevationProperty`, `trackColorProperty`, `thumbColorProperty`, `indicatorColorProperty` | the css properties shared by the controls (`elevation`, `track-color`, `thumb-color`, `indicator-color`): a control declares them with `@cssProperty` and implements `[property.setNative]` instead of defining its own |
| `/elevation-shadow` | iOS: `ElevationShadow`, the shadow of a capsule as a layer under a glass or blur view, redrawn only when its frame or elevation changed |
| `/formatted-text` | `createNativeFormattedText`, `renderFormattedTextToImageSource`: spans to `SpannableString`/`NSAttributedString` and to icons. Uses `@nativescript-community/text` when it is installed (optional) |
| `/border-background` | `applyBorderBackground`: border and radius for controls whose core discards the background |
| `/button-variant`, `/ios-button-configuration` | button variants and `UIButton.Configuration` helpers |

## Svelte 5

`installMixins()` adds `elevation`, `dynamicElevationOffset`, `rippleColor` and `rippleColorAlpha` to every view (Android only, ignored on iOS). One import types them as attributes of any element for svelte-check, with nothing to register (no tag, so no `register()`):

```ts
import '@nativescript-community/ui-core/svelte5';
```

```svelte
<stackLayout elevation="4" rippleColor="#ffb82b" />
```

The attributes type is exported as `ViewMaterialAttributes`. Needs `@nativescript-community/svelte-native` 5 in the app.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
