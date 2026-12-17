{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-refreshlayout-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-refreshlayout-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `SwipeRefreshLayout` + a nested scrolling pull for the bottom | `UIRefreshControl` + a spinner pulled at the end |

## Installation

```bash
npm install @nativescript-community/ui-refreshlayout
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<RefreshLayout bottomEnabled="true" refreshing="{{ top }}" bottomRefreshing="{{ bottom }}" refresh="{{ onTop }}" bottomRefresh="{{ onBottom }}">
    <CollectionView items="{{ items }}" reverseLayout="true" />
</RefreshLayout>
```
The edges are **visual**: with `reverseLayout` the top of the screen shows the oldest messages. Set `refreshing`/`bottomRefreshing` back to `false` when the work is done.

## API

| Property | |
|---|---|
| `refreshing`, `bottomRefreshing` | state of the two refreshes |
| `topEnabled` (default `true`), `bottomEnabled` (default `false`) | which pulls are active |
| events `refresh`, `bottomRefresh` | |
| `indicatorColor`, `indicatorFillColor` | CSS `indicator-color`, `indicator-fill-color` |
| `refreshControl` | the `UIRefreshControl` (iOS) |

Same API as the former `@nativescript-community/ui-pulltorefresh`.

## Svelte 5

One import registers `<uirefreshlayout>` (the plugin is only loaded when the tag is used) and types its attributes and events (`on:refresh`, `on:bottomRefresh`) for svelte-check:

```ts
import { register } from '@nativescript-community/ui-refreshlayout/svelte5';
register();
```

For another tag name, register it and type it in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { UIRefreshLayoutAttributes } from '@nativescript-community/ui-refreshlayout/svelte5';

registerNativeViewElement('fancyrefresh', () => require('@nativescript-community/ui-refreshlayout').RefreshLayout);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            fancyrefresh: UIRefreshLayoutAttributes;
        }
    }
}
```

Write the tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked). Needs `@nativescript-community/svelte-native` 5 in the app.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
