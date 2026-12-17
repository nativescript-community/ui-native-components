{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-searchbar-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-searchbar-android.png" height="500" /> |

{{ template:toc }}

| Android | iOS |
|---|---|
| `SearchView` styled as a M3 search bar | `UISearchBar` |

## Installation

```bash
npm install @nativescript-community/ui-searchbar
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.

## Usage

```xml
<SearchBar hint="Search" variant="filled" textChange="{{ onText }}" submit="{{ onSubmit }}" />
```

## API

Same API as the core `SearchBar` (`text`, `hint`, `submit`, `clear`...), plus:

| Property | |
|---|---|
| `variant` | `filled`, `outline` (Material) or `prominent`, `minimal` (iOS) |
| `formattedHint`, `formattedText` | spans. Uses `@nativescript-community/text` when installed (optional) |

`background-color`, `border` and `border-radius` apply to the bar.

## Svelte 5

One import registers `<uisearchbar>` (the search bar is only loaded when the tag is used) and types its attributes for svelte-check:

```ts
import { register } from '@nativescript-community/ui-searchbar/svelte5';
register();
```

For another tag name, register it and type it in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { UISearchBarAttributes } from '@nativescript-community/ui-searchbar/svelte5';

registerNativeViewElement('fancysearch', () => require('@nativescript-community/ui-searchbar').SearchBar);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            fancysearch: UISearchBarAttributes;
        }
    }
}
```

Write the tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked). Needs `@nativescript-community/svelte-native` 5 in the app.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
