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
<h1 align="center">@nativescript-community/ui-switch</h1>
<p align="center">
		<a href="https://npmcharts.com/compare/@nativescript-community/ui-switch?minimal=true"><img alt="Downloads per month" src="https://img.shields.io/npm/dm/@nativescript-community/ui-switch.svg" height="20"/></a>
<a href="https://www.npmjs.com/package/@nativescript-community/ui-switch"><img alt="NPM Version" src="https://img.shields.io/npm/v/@nativescript-community/ui-switch.svg" height="20"/></a>
	</p>

<p align="center">
  <b>Switch augmented with onBackgroundColor. Material on Android, native UISwitch on iOS.</b></br>
  <sub><sub>
</p>

<br />


| iOS | Android |
| --- | --- |
| <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-switch-ios.png" height="500" /> | <img src="https://github.com/nativescript-community/ui-native-components/raw/master/images/ui-switch-android.png" height="500" /> |


[](#table-of-contents)

## Table of Contents

* [Installation](#installation)
* [Usage](#usage)
* [Svelte 5](#svelte-5)
* [API](#api)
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
| `MaterialSwitch` | `UISwitch` |


[](#installation)

## Installation

```bash
npm install @nativescript-community/ui-switch
```

The Android components use **Material 3**: see the [repository README](https://github.com/nativescript-community/ui-native-components#installation) for the theme.


[](#usage)

## Usage

```xml
<Switch checked="true" onBackgroundColor="#6750a4" />
```


[](#svelte-5)

## Svelte 5

With `@nativescript-community/svelte-native` >= 5 (not a dependency of this package), one import registers `<switch>` and brings its typings for svelte-check:

```ts
import { register } from '@nativescript-community/ui-switch/svelte5';
register(); // the plugin is only loaded when the tag is used
```

To use another tag name, register it yourself and type it with the exported `SwitchAttributes`, in any `.ts` file of the app:

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { SwitchAttributes } from '@nativescript-community/ui-switch/svelte5';

registerNativeViewElement('myswitch', () => require('@nativescript-community/ui-switch').Switch);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            myswitch: SwitchAttributes;
        }
    }
}
```

The registration ignores the case of the name, but the typings are looked up with the name as written in the template: declare the key as you write the tag (`myswitch`, a `<mySwitch>` tag would not be typed).

Svelte 5 reads an attribute starting with `on` as an event handler: `onBackgroundColor="#6750a4"` is a compile error, set it from the script instead.


[](#api)

## API

Same API as the core `Switch`, plus:

| Property / event | | |
|---|---|---|
| `onBackgroundColor` | track color when on | both |
| `controlled` | the switch never changes `checked` by itself: a tap fires `toggle`, the thumb stays, and the owner accepts by setting `checked` | both |
| `toggle` | fired when the person toggles the switch (`value` is the requested state), never when `checked` is set from code | both |
| `checkedTrackColor`, `uncheckedTrackColor` | track color per state | Android |
| `checkedTrackOutlineColor`, `uncheckedTrackOutlineColor` | track outline color per state | Android |
| `checkedThumbColor`, `uncheckedThumbColor` | thumb color per state | Android |
| `thumbIcon`, `thumbIconColor` | icon in the thumb while on (an `ImageSource`, `res://name` or a file path) | Android |

A color that is not set keeps the Material look, and so do the disabled states.

```xml
<Switch checked="false" controlled="true" toggle="onToggle"
        checkedTrackColor="#6750a4" uncheckedTrackOutlineColor="#79747e" thumbIcon="res://ic_check" />
```

```ts
function onToggle(event: SwitchToggleEventData) {
    // the switch has not moved: accept the change, or leave `saved` as it is to refuse it
    save(event.value).then(() => (saved = event.value));
}
```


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
