{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-bottom-navigation-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-bottom-navigation-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `NavigationBarView` + `ViewPager` | `UITabBarController` |

## Installation

```bash
npm install @nativescript-community/ui-bottom-navigation
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<BottomNavigation selectedIndex="0">
    <TabStrip>
        <TabStripItem><Label text="Home" /><Image src="sys://house" /></TabStripItem>
        <TabStripItem><Label text="Search" /><Image src="sys://magnifyingglass" /></TabStripItem>
    </TabStrip>
    <TabContentItem><GridLayout><Label text="Home" /></GridLayout></TabContentItem>
    <TabContentItem><GridLayout><Label text="Search" /></GridLayout></TabContentItem>
</BottomNavigation>
```

## API

Same API as the NativeScript `BottomNavigation` (`selectedIndex`, `selectedIndexChanged`, `TabStrip`, `TabStripItem`, `TabContentItem`).
`TabStrip`, `TabStripItem` and `TabContentItem` come from `@nativescript-community/ui-core-tabs` and must be registered too in svelte-native (`uitabstrip`, `uitabstripitem`, `uitabcontentitem`).
`TabStripItem` labels support spans (`formattedText`).

## iOS 26 features

The tab bar of iOS 26 minimizes on scroll, can host an accessory and a search tab. They are ignored on Android and, for the accessory and the minimize behavior, before iOS 26.

```xml
<BottomNavigation minimizeBehavior="onScrollDown" searchTab="true" searchHint="Search" search="{{ onSearch }}" searchSubmit="{{ onSubmit }}">
    <TabStrip>...</TabStrip>
    <TabContentItem>...</TabContentItem>

    <!-- the results of the search tab -->
    <BottomSearchContent>
        <StackLayout>...</StackLayout>
    </BottomSearchContent>

    <!-- a view above the tab bar (inline with it when it is minimized), any NativeScript view -->
    <BottomAccessory>
        <GridLayout columns="*,auto">...</GridLayout>
    </BottomAccessory>
</BottomNavigation>
```

| Property | |
|---|---|
| `minimizeBehavior` | `automatic`, `never`, `onScrollDown`, `onScrollUp`: the content must scroll (a ScrollView, a ListView, a CollectionView...) |
| `accessory` / `<BottomAccessory>` | a view above the tab bar. It stays interactive |
| `searchTab`, `searchHint` | iOS 18+: adds a search tab at the end. On iOS 26 it is a separate glass button which expands to a search field in the bar |
| `<BottomSearchContent>` | the content of the search tab (the results) |
| events `search`, `searchSubmit` (`event.text`) | the text changed, the keyboard search key |

In svelte-native register `uibottomaccessory` and `uibottomsearchcontent` (`BottomAccessory` and `BottomSearchContent` are exported by the package).

## Svelte 5

One import registers `<uibottomnavigation>`, `<uibottomaccessory>` and `<uibottomsearchcontent>` (an element is only loaded when its tag is used) and types their attributes for svelte-check. The `<uitabstrip>`, `<uitabstripitem>` and `<uitabcontentitem>` children come from `@nativescript-community/ui-core-tabs` and are registered the same way:

```ts
import { register } from '@nativescript-community/ui-bottom-navigation/svelte5';
import { register as registerTabElements } from '@nativescript-community/ui-core-tabs/svelte5';
register();
registerTabElements();
```

Events: `onselectedIndexChanged`, `onsearch` and `onsearchSubmit` (Svelte 5 form), also as `on:selectedIndexChanged`...

For another tag name, register it and type it in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { UIBottomNavigationAttributes } from '@nativescript-community/ui-bottom-navigation/svelte5';

registerNativeViewElement('mainnav', () => require('@nativescript-community/ui-bottom-navigation').BottomNavigation);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            mainnav: UIBottomNavigationAttributes;
        }
    }
}
```

`UIBottomAccessoryAttributes` and `UIBottomSearchContentAttributes` type the other two.

Write the tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked). Needs `@nativescript-community/svelte-native` 5 in the app.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
