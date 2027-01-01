{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-segmentedbar-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-segmentedbar-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `MaterialButtonToggleGroup` | `UISegmentedControl` |

## Installation

```bash
npm install @nativescript-community/ui-segmentedbar
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<SegmentedBar selectedIndex="0">
    <SegmentedBarItem title="Day" />
    <SegmentedBarItem src="sys://list.bullet" />
</SegmentedBar>
```

## Svelte 5

With `@nativescript-community/svelte-native` >= 5 (not a dependency of this package), one import registers `<segmentedbar>` and `<segmentedbaritem>` and brings their typings for svelte-check:

```ts
import { register } from '@nativescript-community/ui-segmentedbar/svelte5';
register(); // the plugin is only loaded when a tag is used
```

To use other tag names, register them yourself and type them with the exported `SegmentedBarAttributes` and `SegmentedBarItemAttributes`, in any `.ts` file of the app:

```ts
import { NativeElementPropType, registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { SegmentedBarAttributes, SegmentedBarItemAttributes } from '@nativescript-community/ui-segmentedbar/svelte5';

registerNativeViewElement('mybar', () => require('@nativescript-community/ui-segmentedbar').SegmentedBar, null, { items: NativeElementPropType.Array });
registerNativeViewElement('mybaritem', () => require('@nativescript-community/ui-segmentedbar').SegmentedBarItem, 'items');

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            mybar: SegmentedBarAttributes;
            mybaritem: SegmentedBarItemAttributes;
        }
    }
}
```

The registration ignores the case of the name, but the typings are looked up with the name as written in the template: declare the keys as you write the tags (`mybar`, a `<myBar>` tag would not be typed).

## API

Same API as the core `SegmentedBar`, and `SegmentedBar` adds:

| Property | |
|---|---|
| `expressive` | Android: a Material 3 Expressive connected button group (Material 1.13+, the default is `1.14.0`): tonal buttons 2dp apart, the checked one fully round, the others with small inner corners, animated by the group. Read when the native view is created. No effect on iOS |
| `apportionsSegmentWidthsByContent` | `true` (default): a segment is as wide as its content. `false`: all the segments are as wide as the widest. With an explicit `width` on the bar, the extra width is shared between the segments |
| `elevation` | iOS: the height of the shadow of the bar, in dp: a layer of the parent under the bar, cut by its shape so that it does not show through the glass. It can be set from css. A parent that clips (a layout with `clipToBounds`, the items of a `CollectionView` with `clipChildren`) cuts the shadow |
| `trackColor` | iOS 26: the color under the glass of the bar, which otherwise shows what is behind it |
| `thumbColor` | iOS 26: the color of the raised pill under the glass of the chosen segment |
| `backgroundColor`, `color` | Fill and text color of the segments. Android: the group itself stays transparent, the colors apply to each segment (the checked one uses the selected colors below, each falls back to the other when it is the only one set). The colors are applied again after each change of the chosen segment and while the group animates it, so the group cannot replace them |
| `selectedBackgroundColor`, `selectedTextColor` | Fill and text color of the chosen segment |

`SegmentedBarItem` adds:

| Property | |
|---|---|
| `src` | icon: file, resource, url, `font://`, `sys://` (SF Symbol), an ImageSource or a FormattedString (spans drawn into an icon) |
| `formattedText` | spans. On iOS they are drawn as an image (`UISegmentedControl` only shows plain titles). Uses `@nativescript-community/text` when installed (optional) |
| `width` | width of the segment in dip. Automatic (the width of the content) when not set |
| `accessibilityLabel` | what a screen reader says for the segment instead of its title, needed by an icon only segment. Android: the content description of the segment. iOS: the accessibility label of the icon image (a segment with a title reads its title) |

The `selectedIndex` is kept when the `items` are replaced: the segment at that index is selected again.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
