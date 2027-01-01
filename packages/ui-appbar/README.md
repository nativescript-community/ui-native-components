<!-- ⚠️ This README has been generated from the file(s) "blueprint.md" ⚠️-->
<!--  !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      DO NOT EDIT THIS READEME DIRECTLY! Edit "bluesprint.md" instead.
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! -->
<h1 align="center">@nativescript-community/ui-appbar</h1>
<p align="center">
		<a href="https://npmcharts.com/compare/@nativescript-community/ui-appbar?minimal=true"><img alt="Downloads per month" src="https://img.shields.io/npm/dm/@nativescript-community/ui-appbar.svg" height="20"/></a>
<a href="https://www.npmjs.com/package/@nativescript-community/ui-appbar"><img alt="NPM Version" src="https://img.shields.io/npm/v/@nativescript-community/ui-appbar.svg" height="20"/></a>
	</p>

<p align="center">
  <b>App bar and page: Material top app bar (collapsing, lift on scroll) on Android, native navigation bar on iOS</b></br>
  <sub><sub>
</p>

<br />


| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-appbar-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-appbar-android.png" height="500" /> |


[](#table-of-contents)

## Table of Contents

* [Installation](#installation)
* [Usage](#usage)
* [API](#api)
* [Items](#items)
* [Hide on scroll](#hide-on-scroll)
* [Bottom items](#bottom-items)
* [Custom views (Android)](#custom-views-android)
* [Overlay](#overlay)
* [Svelte 5](#svelte-5)
* [Demos and Development](#demos-and-development)
	* [Repo Setup](#repo-setup)
	* [Build](#build)
	* [Demos](#demos)
* [Contributing](#contributing)
	* [Update repo ](#update-repo-)
	* [Update readme ](#update-readme-)
	* [Update doc ](#update-doc-)
	* [Publish](#publish)
	* [modifying submodules](#modifying-submodules)
* [Questions](#questions)


[](#installation)

## Installation

```bash
npm install @nativescript-community/ui-appbar
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.


[](#usage)

## Usage

| | Android | iOS |
|---|---|---|
| `AppPage` | Page whose content is in a `CoordinatorLayout` (nested in the Page root: compatible with gesturehandler) | regular Page |
| `AppBar` | `MaterialToolbar` in an `AppBarLayout`, M3 `CollapsingToolbarLayout` for `medium` / `large` | the navigation bar (Liquid Glass buttons on iOS 26), large title |

```svelte
<appPage>
  <appBar title="Inbox" subtitle="3 unread" size="large" scrollBehavior="lift" />
  <collectionview ... />
</appPage>
```

Svelte 4: register the svelte elements once (`registerElement` of svelte-native): `import { register } from '@nativescript-community/ui-appbar/svelte'; register();`. Svelte 5: see [Svelte 5](#svelte-5).


[](#api)

## API

| property | |
|---|---|
| `size` | `small` (default), `medium`, `large`: title that collapses with the scroll |
| `scrollBehavior` (Android notes: the surface of the bar is the AppBarLayout, the toolbar is flat and transparent; the icons follow the css `color`, the surface the css `background-color`, else the theme colors; `lift` changes the surface color and the status bar area follows) | `none`, `lift` (elevation / separator only when content scrolls under the bar), `hide` (the whole bar, also a large one, leaves the screen when scrolling down and comes back when scrolling up) |
| `subtitle`, `formattedTitle` | subtitle, title with spans |
| `titleTap` event | raised when the title or the subtitle is tapped. iOS: only a `small` bar, the title is then drawn by the plugin (custom title view, `color`, `titleFont*` and `subtitleFont*` apply) instead of the system one; large titles are not tappable. Android: the tap on the toolbar (or the collapsing layout) |
| `transitionDuration` | duration in ms of the cross dissolve (iOS) / fade (Android) of the title, the subtitle and the buttons when their text, color or font change while the bar is shown. 0 (default): the change is immediate |
| `titleFontFamily`, `titleFontSize`, `titleFontWeight` | the font of the title, inline and large / expanded (the css font of the bar is the fallback on iOS) |
| `titleMaxLines` | the number of lines of the large / medium title, the bar grows with them. Default `1`. iOS 26: the lines after the first one are drawn below the large title, with its font (before iOS 26 a large title is one line) |
| `titleAutoSize`, `titleMinFontSize` | the large / medium title shrinks until it fits in `titleMaxLines`, down to `titleMinFontSize` (default: the size of the collapsed title on Android, 17 on iOS). iOS: before iOS 26 a large title never wraps, it shrinks to fit its line |
| `subtitleFontFamily`, `subtitleFontSize`, `subtitleFontWeight` | the font of the subtitle |
| `translucent` | the content scrolls under the bar, which is see through: iOS a blur tinted with the color of the bar, Android the color of the bar at 85%. Set `scrollTarget`; the scrolling view must be the content of the page (iOS) |
| `searchable`, `searchHint` | search: iOS `UISearchController` under the title, Android a collapsible `SearchView` action. Events `searchChange`, `searchSubmit`, `searchCancel` (`text`). `searchText` (read only) is the text; `searchExpanded` (read only, event `searchExpandedChange`) is true while the search is open, also with an empty text; `closeSearch()` closes it whatever the `searchMode` (Android and iOS) and returns true when there was one to close |
| `searchMode` | Android: `collapsible` (default, a search icon in the bar) `bar` (Material 3 `SearchBar` under the title which opens a full screen `SearchView`; its suggestions / results go in `<appPageSearchContent>`, a child of the page) or `inline` (Material 3 `SearchBar` that morphs into an editable field in place: filter your content from `searchChange`, no full screen view; without a `title` the bar hosts the navigation icon and the actions, `closeSearch()` closes it) |
| `searchPlacement` | iOS 26: where the search bar goes: `stacked` (under the title, default), `integrated` (a glass button / field in the bar), `integratedButton`, `integratedCentered`, `automatic` |
| `rootNavigationButton` | iOS: where the `navigationButton` is shown on the root page of a Frame, where the system has no back item: `auto` (default) on a presented Frame (a modal), `always`, `never`. Its icon and text are the ones of the `navigationButton`. Android: ignored, the navigation icon is always shown |
| `scrollTarget`, `scrollTargetId` | the scrolling view the bar follows (iOS: `setContentScrollView`), as a view or by its `id` in the page. By default (Android) the first scrolling view of the content is searched: giving it spares that search |

Status and limits: see [APPBAR_PLAN.md](../../APPBAR_PLAN.md). On iOS a large title on a pushed page uses the UIKit `Always` mode, which never shows the inline title: a title view is shown while the bar is collapsed (the height of the bar tells). On the root page of the Frame UIKit does it.
On Android the bar draws under the status bar (edge to edge) and the page handles the inset.


[](#items)

## Items

`<appBarItem>` is the core `ActionItem` with `menu` (items of `@nativescript-community/ui-menu`: iOS native menu of the bar button, Android popup menu; a function returning the items, or a promise of them, is called each time the menu opens) `prominent` (iOS 26 tinted glass, filled with the tint) and `isEnabled` (`false` greys the action out and ignores the taps, can change at runtime).

```svelte
<appBar title="Inbox">
  <appBarItem text="More" icon="sys://ellipsis" menu={[{ title: 'Share', onSelect }, { separator: true }, { title: 'Delete', destructive: true }]} />
  <appBarItem text="Edit" prominent />
</appBar>
```


[](#hide-on-scroll)

## Hide on scroll

`hideOnScroll` (the scrolling view) of `@nativescript-community/ui-floatingactionbutton` and `@nativescript-community/ui-bottomnavigationbar`: hidden when the content scrolls down, shown when it scrolls up.

```svelte
<appPage>
  <appBar searchable searchMode="bar" on:searchChange={(e) => (query = e.text)} />
  <collectionview ... />
  <appPageSearchContent><label text="results for {query}" /></appPageSearchContent>
</appPage>
```
On iOS `searchMode` and `searchContent` are ignored: the `UISearchController` is used, filter the main content from `searchChange`.

`badge` on an item (and on a bottom item): a number, a text or `true` (a dot). Android `BadgeDrawable`, iOS 26 `UIBarButtonItemBadge` (the iOS 26.5 bottom toolbar does not draw it, the navigation bar does).

A view inside the item is its `actionView`: use our components in the bar. The view gets its own `tap` event.
On iOS 26 the system puts it in a Liquid Glass capsule, use a plain / text variant of the button.

```svelte
<appBarItem ios.position="right" android.position="actionBar">
  <uibutton text="Go" variant="text" on:tap={go} />
</appBarItem>
```

`android.position` (`actionBar`, `actionBarIfRoom`, `popup`) and `ios.position` (`left`, `right`) are typed attributes of `<appBarItem>` in the Svelte 5 typings: `<appBarItem android.position={item.position} />` type checks, no helper needed.


[](#bottom-items)

## Bottom items

`bottomBarStyle` (Android: `floating`, the default, a Material 3 Expressive floating toolbar over the content, or `bottomAppBar`; iOS ignores it) and `bottomItems` (`{ text, icon, spacer, menu, color, prominent, enabled, onTap }`, event `bottomItemTap`; `color` tints the button (icon and text) on both platforms, e.g. the error color for a delete action; `prominent` is the iOS 26 tinted glass button; `enabled: false` greys the button out and ignores the taps; `menu` makes the button open a menu: iOS native, Android popup above the bar): iOS the bottom toolbar of the navigation controller (Liquid Glass buttons on iOS 26, `spacer` is a flexible space), Android a Material `BottomAppBar` (with `scrollBehavior="hide"` it hides on scroll; the actions are at the start, `spacer` is ignored).
The last items of the `scrollTarget` stay above the Android bar. The icons of the Android bars take the color of the bar (`color` css, else the theme `colorOnSurface`) and follow a dark / light switch.

```svelte
<appBar bottomItems={[{ icon: 'sys://house', text: 'Home', onTap }, { spacer: true }, { icon: 'sys://plus', text: 'Add', onTap }]} />
```


[](#custom-views-android)

## Custom views (Android)

`<appBarSearchField>` (`searchField`) replaces the built-in text field of the `inline` search by any NativeScript `TextField` (core, or `@nativescript-community/ui-textfield`). The bar puts it between the back and the clear buttons and keeps `searchChange`, `searchSubmit`, the clear button and the keyboard working with it.
Android: `bottomBarBackgroundColor` (the container) and `bottomBarColor` (the default color of the items, an item `color` wins) fit the bottom bar to a dark screen in a light theme; default is the theme.

`<appBarBottomView>` (`bottomView`) puts any view in the `floating` bottom toolbar instead of the `bottomItems` buttons (`bottomItems` stay the default; the `bottomAppBar` style ignores `bottomView`). Both are ignored on iOS.

```svelte
<appBar searchable searchMode="inline" on:searchChange={(e) => (query = e.text)}>
  <appBarSearchField><textfield hint="Search" /></appBarSearchField>
  <appBarBottomView><stacklayout orientation="horizontal"><button text="Share" /></stacklayout></appBarBottomView>
</appBar>
```


[](#overlay)

## Overlay

Views anchored to the page itself (a FAB, a bottom bar) go in `<appPageOverlay>`, not in the page content: on Android the content of an `AppPage` is taller than the screen while a medium / large bar is expanded, so a bottom anchored view would be off screen.
On iOS the overlay is laid out over the content, inside the safe area; its empty areas let the touches go through.

```svelte
<appPage>
  <appBar ... />
  <collectionview ... />
  <appPageOverlay>
    <uifloatingactionbutton verticalAlignment="bottom" horizontalAlignment="right" />
  </appPageOverlay>
</appPage>
```


[](#svelte-5)

## Svelte 5

One import registers `<appPage>`, `<appBar>`, `<appBarItem>`, `<appBarSearchField>`, `<appBarBottomView>`, `<appPageSearchContent>`, `<appPageOverlay>` and `<navigationButton>` and types their attributes and events (`on:searchChange`, `on:searchSubmit`, `on:searchCancel`, `on:searchExpandedChange`, `on:titleTap`, `on:bottomItemTap`) for svelte-check:

```ts
import { register } from '@nativescript-community/ui-appbar/svelte5';
register();
```

`<appPage>` and `<appBar>` are registered with their own element classes (`navigate` needs a `PageElement`, the bar handles `actionItems`): keep these two names. The other tags can be registered under another name, in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { AppBarItemAttributes } from '@nativescript-community/ui-appbar/svelte5';

registerNativeViewElement('fancyitem', () => require('@nativescript-community/ui-appbar').AppBarItem, 'actionItems');

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            fancyitem: AppBarItemAttributes;
        }
    }
}
```

Write a custom tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked; the default tags are typed under the camelCase names above, `<appbar>` is registered but not checked). Needs `@nativescript-community/svelte-native` 5 in the app.


[](#demos-and-development)

## Demos and Development


### Repo Setup

The repo uses submodules. If you did not clone with ` --recursive` then you need to call
```
git submodule update --init
```

The package manager used to install and link dependencies must be `pnpm` or `yarn`. `npm` wont work.

To develop and test:
if you use `yarn` then run `yarn`
if you use `pnpm` then run `pnpm i`

**Interactive Menu:**

To start the interactive menu, run `npm start` (or `yarn start` or `pnpm start`). This will list all of the commonly used scripts.

### Build

```bash
npm run build.all
```
WARNING: it seems `yarn build.all` wont always work (not finding binaries in `node_modules/.bin`) which is why the doc explicitly uses `npm run`

### Demos

```bash
npm run demo.[ng|react|svelte|vue].[ios|android]

npm run demo.svelte.ios # Example
```

Demo setup is a bit special in the sense that if you want to modify/add demos you dont work directly in `demo-[ng|react|svelte|vue]`
Instead you work in `demo-snippets/[ng|react|svelte|vue]`
You can start from the `install.ts` of each flavor to see how to register new demos 


[](#contributing)

## Contributing

### Update repo 

You can update the repo files quite easily

First update the submodules

```bash
npm run update
```

Then commit the changes
Then update common files

```bash
npm run sync
```
Then you can run `yarn|pnpm`, commit changed files if any

### Update readme 
```bash
npm run readme
```

### Update doc 
```bash
npm run doc
```

### Publish

The publishing is completely handled by `lerna` (you can add `-- --bump major` to force a major release)
Simply run 
```shell
npm run publish
```

### modifying submodules

The repo uses https:// for submodules which means you won't be able to push directly into the submodules.
One easy solution is t modify `~/.gitconfig` and add
```
[url "ssh://git@github.com/"]
	pushInsteadOf = https://github.com/
```


[](#questions)

## Questions

If you have any questions/issues/comments please feel free to create an issue or start a conversation in the [NativeScript Community Discord](https://nativescript.org/discord).
