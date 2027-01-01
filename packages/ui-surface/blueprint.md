{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-surface-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-surface-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| M3 surface container pill with elevation (`GridLayout` + shape) | `UIVisualEffectView` + `UIGlassEffect` (iOS 26), `UIBlurEffect` before |

## Installation

```bash
npm install @nativescript-community/ui-surface
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<Surface horizontalAlignment="center" verticalAlignment="bottom" padding="6">
    <StackLayout orientation="horizontal">
        <Button variant="plain" src="sys://house" width="52" height="52" />
        <Button variant="plain" src="sys://magnifyingglass" width="52" height="52" />
    </StackLayout>
</Surface>
```
Use `variant="plain"` buttons on iOS and `variant="text"` on Android inside the surface: the surface is then the only visible shape. For a group of buttons that each keep their own glass, use `variant="glass"` buttons (see `ui-button`) in the core `LiquidGlassContainer`, which merges the glass of its children on iOS 26.

When to use it (HIG and Material): for the **navigation and controls layer**, floating above the content, never for content itself (use `ui-card`).

## API

A layout (a `GridLayout`): the children are laid out as usual.

| Property | |
|---|---|
| `variant` | `regular` (default), `clear` or `blur`. `blur`: iOS, a system blur instead of glass, a rectangle without shadow (Android: as `regular`) |
| `interactive` | iOS: the glass reacts to touches |
| `tint` | iOS: tint of the glass |
| `background-color`, `border-width`, `border-color`, `border-radius` | apply to the surface. The shape is a capsule by default |
| `elevation` | The height of the shadow, in dp. Android: the elevation, 6 by default (0 for `clear`). iOS: no shadow when not set; the shadow is a layer of the glass view, outside of its shape only, so it follows the glass when it reacts to a touch. It can be set from css. A parent that clips (a layout with `clipToBounds`, the items of a `CollectionView` with `clipChildren`) cuts the shadow |
| `blurEdge` | iOS, `variant="blur"`: `top` or `bottom`. The blur is full at this edge and fades out toward the opposite one, so content blurs as it goes under a header or a footer. Set `isUserInteractionEnabled="false"` to let the touches through |
| `blurSolid` | iOS, `variant="blur"` with `blurEdge`: the part of the surface (0 to 1, from the edge) that stays fully blurred before the fade. Default 0 |

## Svelte 5

One import registers `<uisurface>` (the surface is only loaded when the tag is used) and types its attributes for svelte-check:

```ts
import { register } from '@nativescript-community/ui-surface/svelte5';
register();
```

For another tag name, register it and type it in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { UISurfaceAttributes } from '@nativescript-community/ui-surface/svelte5';

registerNativeViewElement('fancysurface', () => require('@nativescript-community/ui-surface').Surface);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            fancysurface: UISurfaceAttributes;
        }
    }
}
```

Write the tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked). Needs `@nativescript-community/svelte-native` 5 in the app.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
