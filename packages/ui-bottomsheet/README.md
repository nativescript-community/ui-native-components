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
<h1 align="center">@nativescript-community/ui-bottomsheet</h1>
<p align="center">
		<a href="https://npmcharts.com/compare/@nativescript-community/ui-bottomsheet?minimal=true"><img alt="Downloads per month" src="https://img.shields.io/npm/dm/@nativescript-community/ui-bottomsheet.svg" height="20"/></a>
<a href="https://www.npmjs.com/package/@nativescript-community/ui-bottomsheet"><img alt="NPM Version" src="https://img.shields.io/npm/v/@nativescript-community/ui-bottomsheet.svg" height="20"/></a>
	</p>

<p align="center">
  <b>BottomSheet: showBottomSheet()/closeBottomSheet() on every View. Material on Android, native UISheetPresentationController on iOS.</b></br>
  <sub><sub>
</p>

<br />


| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-bottomsheet-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-bottomsheet-android.png" height="500" /> |


[](#table-of-contents)

## Table of Contents

* [Installation](#installation)
* [Usage](#usage)
* [Svelte 5](#svelte-5)
* [API](#api)
	* [Surface colours](#surface-colours)
	* [Keyboard](#keyboard)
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

| Android | iOS |
|---|---|
| `BottomSheetBehavior` | `UISheetPresentationController` (custom detents on iOS 16+) |


[](#installation)

## Installation

```bash
npm install @nativescript-community/ui-bottomsheet
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.


[](#usage)

## Usage

```ts
import { install } from '@nativescript-community/ui-bottomsheet';
install(); // adds showBottomSheet()/closeBottomSheet() to every View

view.showBottomSheet({
    view: MyContent,
    detents: ['content', 'large'],
    onDetentChange: (index) => console.log(index)
});
```
For svelte-native use the helpers of `@nativescript-community/ui-bottomsheet/svelte`:
```ts
import { showBottomSheet, closeBottomSheet } from '@nativescript-community/ui-bottomsheet/svelte';
const result = await showBottomSheet({ view: MyContent, props: { title: 'Hello' }, detents: [150, 'medium', 'large'] });
```


[](#svelte-5)

## Svelte 5

With `@nativescript-community/svelte-native` >= 5, `@nativescript-community/ui-bottomsheet/svelte5` has the same `showBottomSheet` / `closeBottomSheet` helpers as `/svelte`. It registers no tag: its import also types, for svelte-check, the `prop:bottomSheet` and `on:closedBottomSheet` attributes of every view.

```ts
import { showBottomSheet, closeBottomSheet } from '@nativescript-community/ui-bottomsheet/svelte5';
```


[](#api)

## API

Options of `showBottomSheet`:

| Option | |
|---|---|
| `view`, `context`, `closeCallback`, `animated` | the content and its result |
| `detents` | heights the sheet rests at, smallest first: `'content'`, `'medium'`, `'large'`, a number (dip) or `{ fraction }`. iOS: any number. Android: up to 3 stops (collapsed, half expanded, expanded) |
| `initialDetentIndex`, `onDetentChange(index)`, `view.setBottomSheetDetentIndex(i)` | detent control |
| `largestUndimmedDetentIndex` | no dim (and, on iOS, touches go through) up to this detent |
| `onWillDismiss()` (return `false` to prevent), `onDismissAttempt()` | veto of the user dismissal. Android cannot veto the drag down: use `dismissOnDraggingDownSheet: false` |
| `dismissOnBackgroundTap`, `dismissOnDraggingDownSheet`, `dismissOnBackButton` | dismissal |
| `grabber`, `cornerRadius`, `transparent`, `backgroundOpacity`, `disableDimBackground`, `canTouchBehind` | look |
| `backgroundColor`, `grabberColor` | the colour of the sheet surface and of the drag handle, also while the sheet is shown: see [Surface colours](#surface-colours). The handle colour is Android and Catalyst only |
| `avoidKeyboard` | the sheet rises above the soft keyboard: see [Keyboard](#keyboard) |
| `peekHeight`, `skipCollapsedState` | legacy: use `detents` |
| `scrollExpands`, `edgeAttachedInCompactHeight` | iOS only |
| `trackingScrollView`, `windowSoftInputMode`, `keepStatusBarStyle` | Android only |
| `skipCollapsed` | Android only: only sets `BottomSheetBehavior.skipCollapsed`, so a fling down closes the sheet (`skipCollapsedState` also expands it) |
| `dimAmount`, `maxHeight` | Android only: the darkness of the scrim (0-1) and the tallest the sheet can be (dip, or `{ fraction }` of the screen) |
| `onDetentsMeasured(heightsDp)` | Android only: the height in dip of each detent, once the sheet is laid out |
| `onHandle(handle)` | a read-only, live handle: `view`, and on Android `behavior`, `window`, `state`, `detentCount`, `detentHeights` |

A scrollable content (`ScrollView`, `ListView`, `@nativescript-community/ui-collectionview`) scrolls before the sheet moves on both platforms.

On Android the sheet turns nested scrolling on for the scroll views of its content when it opens. A scroll view that has nothing to scroll must not take part in it, or the sheet cannot be dragged from its content: set `view.bottomSheetNestedScrolling = false` (in svelte: `<scrollview bottomSheetNestedScrolling={false}>`). It can be changed while the sheet is shown, and `true` turns it on for a view the library does not know.

### Surface colours

On Android the sheet is the Material `design_bottom_sheet`: a rounded shape, the drag handle strip and the padding under the content, filled with the surface tone of the *system* theme. An app whose own theme differs from the system one (or that has its own palette) can give the colours:

```ts
view.showBottomSheet({
    view: content,
    detents: ['content'],
    backgroundColor: '#ffffff',
    grabberColor: '#8a8a8a'
});
```

`backgroundColor` fills the shape (the rounded corners stay) and is applied again after the layouts that follow, `backgroundOpacity` still applies on top of it. On iOS it is the background of the sheet controller. `transparent` wins. The handle of an iOS sheet is drawn by the system and has no colour option (`userInterfaceStyle` makes it light or dark); the handle of the Catalyst card has one.

The colours can change while the sheet is shown (the app theme flips under it). Call `updateBottomSheetAppearance` on the view of the sheet or on any view in it; what is not given is left as it is:

```ts
content.updateBottomSheetAppearance({ backgroundColor: dark ? '#1c1b1f' : '#ffffff', grabberColor: dark ? '#938f99' : '#79747e' });
```

### Keyboard

`avoidKeyboard: true` keeps the content above the soft keyboard. Without it the library does nothing for the keyboard (`windowSoftInputMode` is the activity's, and on Android 15+ a sheet no longer resizes for the keyboard).

- Android: the sheet is made as tall as the keyboard covers more (peek height, minimum height and maximum height of the detents), anchored at the bottom, so it grows upward and is back when the keyboard hides. A sheet already at its maximum keeps it and its scrollable content has the room that is left. The keyboard height is read from the window insets; where the window still resizes by itself the insets are consumed and nothing more is done. The window resizes for the keyboard (`adjustResize`) unless `windowSoftInputMode` says otherwise. The content view gets `androidOverflowEdge = 'bottom'`, or its layout would pad its bottom by the keyboard as well and leave no room to its children. Needs `detents`.
- iOS: UIKit lifts the sheet above the keyboard by itself; the content is measured in the room the keyboard leaves and the `'content'` detent follows it, so a tall content is not covered; the focused field is scrolled into view when the content scrolls. A floating or split keyboard does not cover a sheet and counts 0.
- Mac Catalyst: nothing (no soft keyboard).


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
