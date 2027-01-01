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
<h1 align="center">@nativescript-community/ui-surface</h1>
<p align="center">
		<a href="https://npmcharts.com/compare/@nativescript-community/ui-surface?minimal=true"><img alt="Downloads per month" src="https://img.shields.io/npm/dm/@nativescript-community/ui-surface.svg" height="20"/></a>
<a href="https://www.npmjs.com/package/@nativescript-community/ui-surface"><img alt="NPM Version" src="https://img.shields.io/npm/v/@nativescript-community/ui-surface.svg" height="20"/></a>
	</p>

<p align="center">
  <b>Floating surface for toolbars and action groups: Material 3 surface on Android, Liquid Glass (blur before iOS 26) on iOS.</b></br>
  <sub><sub>
</p>

<br />


| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-surface-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-surface-android.png" height="500" /> |


[](#table-of-contents)

## Table of Contents

* [Installation](#installation)
* [Usage](#usage)
* [API](#api)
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

| Android | iOS |
|---|---|
| M3 surface container pill with elevation (`GridLayout` + shape) | `UIVisualEffectView` + `UIGlassEffect` (iOS 26), `UIBlurEffect` before |


[](#installation)

## Installation

```bash
npm install @nativescript-community/ui-surface
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.


[](#usage)

## Usage

```xml
<Surface horizontalAlignment="center" verticalAlignment="bottom" padding="6">
    <StackLayout orientation="horizontal">
        <Button variant="plain" src="sys://house" width="52" height="52" />
        <Button variant="plain" src="sys://magnifyingglass" width="52" height="52" />
    </StackLayout>
</Surface>
```
Use `variant="plain"` buttons on iOS and `variant="text"` on Android inside the surface: the surface is then the only visible shape. For a group of buttons that each keep their own glass, use `variant="glass"` buttons (see `ui-button`) in the core `LiquidGlassContainer`, which merges the glass of its children on iOS 26.

When to use it (HIG and Material): for the **navigation and controls layer**, floating above the content, never for content itself (use `ui-card`).


[](#api)

## API

A layout (a `GridLayout`): the children are laid out as usual.

| Property | |
|---|---|
| `variant` | `regular` (default), `clear` or `blur`. `blur`: iOS, a system blur instead of glass, a rectangle without shadow (Android: as `regular`) |
| `interactive` | iOS: the glass reacts to touches |
| `tint` | iOS: tint of the glass |
| `background-color`, `border-width`, `border-color`, `border-radius` | apply to the surface. The shape is a capsule by default |
| `elevation` | The height of the shadow, in dp. Android: the elevation, 6 by default (0 for `clear`). iOS: no shadow when not set; the shadow is a layer of the glass view, outside of its shape only, so it follows the glass when it reacts to a touch. It can be set from css. A parent that clips (a layout with `clipToBounds`, the items of a `CollectionView` with `clipChildren`) cuts the shadow |
| `blurEdge` | iOS, `variant="blur"`: `top` or `bottom`. The blur is full at this edge and fades out toward the opposite one, so content blurs as it goes under a header or a footer. Set `isUserInteractionEnabled="false"` to let the touches through |
| `blurSolid` | iOS, `variant="blur"` with `blurEdge`: the part of the surface (0 to 1, from the edge) that stays fully blurred before the fade. Default 0 |


[](#svelte-5)

## Svelte 5

One import registers `<uisurface>` (the surface is only loaded when the tag is used) and types its attributes for svelte-check:

```ts
import { register } from '@nativescript-community/ui-surface/svelte5';
register();
```

For another tag name, register it and type it in any `.ts` file of the app (the types come with the `svelte5` import):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { UISurfaceAttributes } from '@nativescript-community/ui-surface/svelte5';

registerNativeViewElement('fancysurface', () => require('@nativescript-community/ui-surface').Surface);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            fancysurface: UISurfaceAttributes;
        }
    }
}
```

Write the tag exactly as the key, in lowercase: registration ignores the case, svelte-check does not (a tag whose case differs from the key is not checked). Needs `@nativescript-community/svelte-native` 5 in the app.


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
