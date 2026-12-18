{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-bottomnavigationbar-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-bottomnavigationbar-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `NavigationBarView` | `UITabBar` |

## Installation

```bash
npm install @nativescript-community/ui-bottomnavigationbar
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<BottomNavigationBar selectedTabIndex="0" tabSelected="{{ onSelected }}">
    <BottomNavigationTab title="Home" icon="sys://house" />
    <BottomNavigationTab title="Search" icon="sys://magnifyingglass" />
</BottomNavigationBar>
```

## API

| Property | |
|---|---|
| `selectedTabIndex`, events `tabSelected`, `tabReselected`, `tabPressed` | selection |
| `titleVisibility` | `always`, `selected`, `never` |
| `compact` | iOS: the bar fills its slot and its items share it (Android: always) |
| `activeColor`, `inactiveColor`, `badgeColor`, `badgeTextColor` | colors |
| `showBadge(index, value)`, `removeBadge(index)` | badges |

`BottomNavigationTab`: `title`, `icon` (resource, file, `font://` or `sys://`), `isSelectable`, `activeColor`, `inactiveColor`.

## Svelte 5

One import registers `<uibottomnavigationbar>` and `<uibottomnavigationtab>` (an element is only loaded when its tag is used) and types their attributes for svelte-check:

```ts
import { register } from '@nativescript-community/ui-bottomnavigationbar/svelte5';
register();
```

Events: `ontabSelected`, `ontabReselected` and `ontabPressed` (Svelte 5 form), also as `on:tabSelected`...

For another tag name, register it and type it in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { UIBottomNavigationBarAttributes } from '@nativescript-community/ui-bottomnavigationbar/svelte5';

registerNativeViewElement('mainbar', () => require('@nativescript-community/ui-bottomnavigationbar').BottomNavigationBar);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            mainbar: UIBottomNavigationBarAttributes;
        }
    }
}
```

`UIBottomNavigationTabAttributes` types the tab.

Write the tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked). Needs `@nativescript-community/svelte-native` 5 in the app.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
