{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

{{ template:toc }}

| Android | iOS |
|---|---|
| a `GridLayout` added to the content of the activity, above the frame and its pages | not implemented: nothing is shown, `addOverlay` returns `false` |

## Installation

```bash
npm install @nativescript-community/ui-overlay
```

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

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
