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
<h1 align="center">@nativescript-community/ui-overlay</h1>
<p align="center">
		<a href="https://npmcharts.com/compare/@nativescript-community/ui-overlay?minimal=true"><img alt="Downloads per month" src="https://img.shields.io/npm/dm/@nativescript-community/ui-overlay.svg" height="20"/></a>
<a href="https://www.npmjs.com/package/@nativescript-community/ui-overlay"><img alt="NPM Version" src="https://img.shields.io/npm/v/@nativescript-community/ui-overlay.svg" height="20"/></a>
	</p>

<p align="center">
  <b>Show any view over the content of the window, above the frame and its pages (Android; no-op on iOS).</b></br>
  <sub><sub>
</p>

<br />



[](#table-of-contents)

## Table of Contents

* [Installation](#installation)
* [Usage](#usage)
* [API](#api)
	* [Options](#options)
	* [Lifecycle](#lifecycle)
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
| a `GridLayout` added to the content of the activity, above the frame and its pages | not implemented: nothing is shown, `addOverlay` returns `false` |


[](#installation)

## Installation

```bash
npm install @nativescript-community/ui-overlay
```


[](#usage)

## Usage

```ts
import { Label } from '@nativescript/core';
import { addOverlay, hasOverlay, removeOverlay } from '@nativescript-community/ui-overlay';

const banner = new Label();
banner.text = 'Recording';
banner.verticalAlignment = 'top';
banner.horizontalAlignment = 'center';

addOverlay(banner, { safeArea: true, avoidKeyboard: false });
hasOverlay(banner); // true
// later
removeOverlay(banner);
```

The overlay is a grid layout that fills the window (less the insets of the options), the view is its child: its `horizontalAlignment`, `verticalAlignment` and margins place it. A touch outside the overlay views goes to the page under them.


[](#api)

## API

| function | |
|---|---|
| `addOverlay(view, options?)` | shows `view` over the content of the window that is in front. `view` must not have a parent. Returns `true` when the view is on screen, `false` when there is no window to show it in yet (it is then shown as soon as one is in front) or on iOS. Throws when `view` is not a `View`, is already an overlay or already has a parent |
| `removeOverlay(view)` | removes a view added with `addOverlay`: it is unloaded and has no parent afterwards. Returns `true` when the view was an overlay |
| `hasOverlay(view)` | `true` when the view was added with `addOverlay` and not removed since, whether it is on screen or not |

### Options

| option | |
|---|---|
| `safeArea` | keep the view out of the system bars and the display cutout. The window is edge to edge, so without it the view is laid out under them. Default `true` |
| `avoidKeyboard` | also keep the view above the on screen keyboard. Default `false` |

### Lifecycle

- The view is a child of the overlay for as long as it is on screen: it is loaded when it is added and unloaded when it is removed.
- When the window is recreated (the activity on Android) the view is rebuilt in the new window; it stays registered while no window is in front.
- The overlay views are in front of each other in the order they were added.
- The overlay views get the css of the app, as the views of a page do.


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
