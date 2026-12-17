{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-tabs-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-tabs-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `TabLayout` + `ViewPager2` | `UISegmentedControl` + `UIPageViewController` |

## Installation

```bash
npm install @nativescript-community/ui-tabs
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<Tabs selectedIndex="0">
    <TabStrip>
        <TabStripItem><Label text="Home" /></TabStripItem>
        <TabStripItem><Label text="Search" /></TabStripItem>
    </TabStrip>
    <TabContentItem><GridLayout><Label text="Home" /></GridLayout></TabContentItem>
    <TabContentItem><GridLayout><Label text="Search" /></GridLayout></TabContentItem>
</Tabs>
```

## API

Same API as the NativeScript `Tabs` (`selectedIndex`, `selectedIndexChanged`, `swipeEnabled`, `offscreenTabLimit`...). `TabStripItem` labels support spans (`formattedText`).
In svelte-native register `uitabs` and the elements of `ui-core-tabs`.

## Svelte 5

One import registers `<uitabs>` (the tabs are only loaded when the tag is used) and types its attributes for svelte-check. Its children `<uitabstrip>`, `<uitabstripitem>` and `<uitabcontentitem>` come from `@nativescript-community/ui-core-tabs` and are registered the same way:

```ts
import { register } from '@nativescript-community/ui-tabs/svelte5';
import { register as registerTabElements } from '@nativescript-community/ui-core-tabs/svelte5';
register();
registerTabElements();
```

Events: `onselectedIndexChanged` (Svelte 5 form), also as `on:selectedIndexChanged`.

For another tag name, register it and type it in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { UITabsAttributes } from '@nativescript-community/ui-tabs/svelte5';

registerNativeViewElement('maintabs', () => require('@nativescript-community/ui-tabs').Tabs);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            maintabs: UITabsAttributes;
        }
    }
}
```

Write the tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked). Needs `@nativescript-community/svelte-native` 5 in the app.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
