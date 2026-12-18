{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

Shared base of `ui-tabs` and `ui-bottom-navigation`: it draws nothing itself, see their screenshots.

{{ template:toc }}

| Android | iOS |
|---|---|
| `TabLayout` / `NavigationBarView` | `UISegmentedControl` / `UITabBar` |

## Installation

```bash
npm install @nativescript-community/ui-core-tabs
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```ts
import { TabContentItem, TabStrip, TabStripItem } from '@nativescript-community/ui-core-tabs';
```

## API

Same API as the NativeScript tab elements. Labels support spans (`formattedText`). In svelte-native register `uitabstrip`, `uitabstripitem` and `uitabcontentitem`.

## Svelte 5

One import registers `<uitabstrip>`, `<uitabstripitem>` and `<uitabcontentitem>` (an element is only loaded when its tag is used) and types their attributes for svelte-check. They are the children of `<uitabs>` (`@nativescript-community/ui-tabs/svelte5`) and `<uibottomnavigation>` (`@nativescript-community/ui-bottom-navigation/svelte5`):

```ts
import { register } from '@nativescript-community/ui-core-tabs/svelte5';
register();
```

Events: `onitemTap` (strip), `onselect` and `onunselect` (item), Svelte 5 form, also as `on:itemTap`...

For another tag name, register it and type it in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { UITabStripAttributes } from '@nativescript-community/ui-core-tabs/svelte5';

registerNativeViewElement('maintabstrip', () => require('@nativescript-community/ui-core-tabs').TabStrip);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            maintabstrip: UITabStripAttributes;
        }
    }
}
```

`UITabStripItemAttributes` and `UITabContentItemAttributes` type the other two.

Write the tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked). Needs `@nativescript-community/svelte-native` 5 in the app.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
