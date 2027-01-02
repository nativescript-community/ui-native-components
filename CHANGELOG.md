# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.18.0](https://github.com/nativescript-community/ui-native-components/compare/v1.17.1...v1.18.0) (2027-01-02)

### Features

* **ui-bottomsheet:** backgroundColor, grabberColor, updateBottomSheetAppearance and avoidKeyboard ([bee3999](https://github.com/nativescript-community/ui-native-components/commit/bee39995839569b738c6fd0ab79711861d01623a))

### Bug Fixes

* **ui-bottomsheet:** avoidKeyboard keeps the three detents of an Android sheet in order ([34de638](https://github.com/nativescript-community/ui-native-components/commit/34de6386a9fbd709c803b18741734431ad749797))
* **ui-bottomsheet:** avoidKeyboard on Android keeps the room of the content layout ([8384b72](https://github.com/nativescript-community/ui-native-components/commit/8384b724d4194ea558935d3b9f0b7a78a156eefa))
* **ui-bottomsheet:** avoidKeyboard on iOS does not add the keyboard to the detent ([171a187](https://github.com/nativescript-community/ui-native-components/commit/171a187e49816252ec690de615eabb79f129ca07))
* **ui-bottomsheet:** keep the nested scrolling paragraph with its section, release the native sheet view on dismiss ([d9faf5b](https://github.com/nativescript-community/ui-native-components/commit/d9faf5b485a51539d97fd81a4ebebd0b62d5912a))

## [1.17.1](https://github.com/nativescript-community/ui-native-components/compare/v1.17.0...v1.17.1) (2027-01-01)

### Bug Fixes

* **ui-bottom-navigation:** a tab picked in the Mac title bar over a pushed page is reported ([226c3b6](https://github.com/nativescript-community/ui-native-components/commit/226c3b69f9a170f0efb27e6447c40aafefb5431a))
* **ui-bottom-navigation:** the controller view follows the size of its parent on ios ([e39ce3d](https://github.com/nativescript-community/ui-native-components/commit/e39ce3d8b75a930aaaa777e627b32ad2532b218b))
* **ui-bottomsheet:** a trackpad or wheel scroll down closes the Mac card ([020887e](https://github.com/nativescript-community/ui-native-components/commit/020887ef448a60adc4720497af7d255bc8e1ee16))
* **ui-bottomsheet:** android detents that do not depend on the content apply before the first layout ([9c30a80](https://github.com/nativescript-community/ui-native-components/commit/9c30a803ddabaa229bfc0c796da1805f948171db))

## [1.17.0](https://github.com/nativescript-community/ui-native-components/compare/v1.16.0...v1.17.0) (2027-01-01)

### Features

* **ui-appbar:** add rootNavigationButton to choose where the iOS root navigation button shows ([1b35147](https://github.com/nativescript-community/ui-native-components/commit/1b351471d35b010dfa3142ede45cfa6c052bed3b))

### Bug Fixes

* **ui-appbar:** show the navigation button on the root page of a Frame on iOS ([3817677](https://github.com/nativescript-community/ui-native-components/commit/3817677577b3a411db771dbed96149da8c354d10)), closes [#74](https://github.com/nativescript-community/ui-native-components/issues/74)

## [1.16.0](https://github.com/nativescript-community/ui-native-components/compare/v1.15.0...v1.16.0) (2027-01-01)

### Features

* **ui-bottom-navigation:** elevation, trackColor, indicatorColor and floatingView on iOS ([526a28b](https://github.com/nativescript-community/ui-native-components/commit/526a28b26dd95201062b5222e745edc31e075f99))
* **ui-segmentedbar:** elevation, trackColor and thumbColor on iOS ([3071848](https://github.com/nativescript-community/ui-native-components/commit/3071848bd61d58b4a6934f363ca79c00d4515375))
* **ui-surface:** blur variant with a fading edge on iOS ([e9eb92d](https://github.com/nativescript-community/ui-native-components/commit/e9eb92d5aaa41178b8cabd83de1c0639401b9fe0))
* **ui-surface:** elevation property ([23dcd49](https://github.com/nativescript-community/ui-native-components/commit/23dcd4939671e380ef0360706ac611aa2d70cd97))
* **ui-surface:** unclip the list cell of a surface with an elevation ([bec6101](https://github.com/nativescript-community/ui-native-components/commit/bec610117ee17297389b69ca794d8fb62e6acee3))

### Bug Fixes

* **ios:** the glass effect is replaced only when it changed, named constants in the segmented bar, docs of the shared css properties ([740db8e](https://github.com/nativescript-community/ui-native-components/commit/740db8e8bcba8dadbef5e28ec2fcf43b3d8c188a))
* **ui-appbar:** android: a hidden bar does not pad the content by the status bar ([210a828](https://github.com/nativescript-community/ui-native-components/commit/210a8282555a7c43b76c8be3927db00e5e9ff78c))
* **ui-bottom-navigation:** iOS 26 tab bar did not load, and an accessory removed with its view stayed set ([f724547](https://github.com/nativescript-community/ui-native-components/commit/f7245474a46828cd30f9514abe38c0c7d69891c2))
* **ui-surface:** the padding workaround of onMeasure applies only to cores that still need it ([8711a8f](https://github.com/nativescript-community/ui-native-components/commit/8711a8f6341483b996cc61f49b5a6d1b0bd1acbf)), references [NativeScript#11562](https://github.com/NativeScript/issues/11562)
* **ui-surface:** the shadow is a capsule like the glass ([a818da5](https://github.com/nativescript-community/ui-native-components/commit/a818da5754d2eecc1c412452bafe6ac396ec82ef))
* **ui-surface:** the shadow is not clipped when the style is applied again ([43dc3ef](https://github.com/nativescript-community/ui-native-components/commit/43dc3efefa3b8e583f7c69ef4cfaaa1a93044343))

## [1.15.0](https://github.com/nativescript-community/ui-native-components/compare/v1.14.0...v1.15.0) (2026-12-31)

### Features

* **ui-overlay:** add ui-overlay (addOverlay / removeOverlay / hasOverlay, Android) ([b1a8b7c](https://github.com/nativescript-community/ui-native-components/commit/b1a8b7c52ab1b9f454c845c822c8be0cc0287783))

## [1.14.0](https://github.com/nativescript-community/ui-native-components/compare/v1.13.1...v1.14.0) (2026-12-31)

### Features

* **ui-appbar:** closeSearch for every searchMode, searchExpanded, typed searchText and android.position ([5e2449d](https://github.com/nativescript-community/ui-native-components/commit/5e2449da41a1b32d9749d60cdad9c08cb86cff44))
* **ui-bottomsheet:** skipCollapsed, dimAmount, maxHeight, onDetentsMeasured, onHandle, bottomSheetNestedScrolling ([20edb3e](https://github.com/nativescript-community/ui-native-components/commit/20edb3e5aaa31214684cde56d64977d09c6f79a3))
* **ui-menu:** android: checkPosition leading puts the check of a single choice at the start of the row ([4acfc2c](https://github.com/nativescript-community/ui-native-components/commit/4acfc2cb7b7c21f4b677c1946ceac951e0e2a04e))
* **ui-menu:** ios: setMenuColors is a no-op ([c4f0d31](https://github.com/nativescript-community/ui-native-components/commit/c4f0d316a5aa9aa165b0fed8c1ad4a14bb7be0ef))
* **ui-segmentedbar:** android: backgroundColor, color, selectedBackgroundColor and selectedTextColor theme the segments ([1c25c37](https://github.com/nativescript-community/ui-native-components/commit/1c25c37a0eda1bd48b6001fae95e3680f8167dda))
* **ui-segmentedbar:** android: colors survive the group animation, per item accessibilityLabel, items typed as core items ([12e5946](https://github.com/nativescript-community/ui-native-components/commit/12e59466571d15b721e513727244979f8b4d6348))
* **ui-segmentedbar:** android: expressive, a Material 3 Expressive connected button group ([9e16758](https://github.com/nativescript-community/ui-native-components/commit/9e167581da1eafa9274a79e8519a48e4b29c9823))
* **ui-switch:** controlled mode, toggle event, per-state tints and thumb icon ([d3b5645](https://github.com/nativescript-community/ui-native-components/commit/d3b5645051b69e13907c1cc7ab45c7342932c560))

### Bug Fixes

* **ui-appbar:** closeSearch no longer re-enters from a searchCancel handler on a collapsible search ([c6bebfe](https://github.com/nativescript-community/ui-native-components/commit/c6bebfebbe12594642337d00ac80a261dc9b395d))
* **ui-bottomsheet:** android: honour fraction detents for content that fills its parent ([d10d8a6](https://github.com/nativescript-community/ui-native-components/commit/d10d8a64ec5e61c346dcf04799c538f922c20dc3))
* **ui-bottomsheet:** android: size detents from the measured content height ([1a749b7](https://github.com/nativescript-community/ui-native-components/commit/1a749b740815aa14178fce48f3dbfc51792f3f47))
* **ui-bottomsheet:** guard onHandle/onDetentsMeasured listeners, ignore NaN dimAmount ([020e2ed](https://github.com/nativescript-community/ui-native-components/commit/020e2eda83973c3a1238f565c17f064268074b33))
* **ui-menu:** android: grow the popup from the anchor, not from the popup corner ([35b3a02](https://github.com/nativescript-community/ui-native-components/commit/35b3a0270cf322bd5fdf640a787af4a4ce2b1f16))
* **ui-progress:** android: read trackGap from the view, not from Style ([0e408a2](https://github.com/nativescript-community/ui-native-components/commit/0e408a2be46287a11104cd0a440f230a52fae60e))
* **ui-progress:** android: the track starts after a wavy indicator, add trackGap ([414afa7](https://github.com/nativescript-community/ui-native-components/commit/414afa7f3b0217a9b7fb94dc2365f27f0b51dd55))
* **ui-slider:** android: never create a zero-range slider ([7a1ae65](https://github.com/nativescript-community/ui-native-components/commit/7a1ae6546af204807c8f5297967135da5a9749e1))
* **ui-switch:** clear color filters for every tint, tolerate a missing native view on dispose ([7a8d840](https://github.com/nativescript-community/ui-native-components/commit/7a8d8402788e373c4b67a8e921036a36680e1bb1))

## [1.13.1](https://github.com/nativescript-community/ui-native-components/compare/v1.13.0...v1.13.1) (2026-12-25)

### Bug Fixes

* **ui-button:** android: a corner radius of its own each, not the top left one for all four ([005ce89](https://github.com/nativescript-community/ui-native-components/commit/005ce89f1977692a6875a11caad039966eac428b))

## [1.13.0](https://github.com/nativescript-community/ui-native-components/compare/v1.12.1...v1.13.0) (2026-12-22)

### Features

* **ui-appbar:** wrap and auto size the large title ([e2843d4](https://github.com/nativescript-community/ui-native-components/commit/e2843d4be02afb33eb455668539603083de9f914))

## [1.12.1](https://github.com/nativescript-community/ui-native-components/compare/v1.12.0...v1.12.1) (2026-12-21)

### Features

* **ui-bottomsheet:** `setBottomSheetDragLocked()` keeps the sheet still while its content drags ([7678028](https://github.com/nativescript-community/ui-native-components/commit/76780284dbbd05f818edcda0e55703a42fa8a7be))

## [1.12.0](https://github.com/nativescript-community/ui-native-components/compare/v1.11.0...v1.12.0) (2026-12-19)

### Features

* **ui-bottomnavigationbar:** `compact` option, selected index kept when the tabs are created ([75ba85d](https://github.com/nativescript-community/ui-native-components/commit/75ba85dfd9583264c5516a2f3b63ab0604cc3888))
* **ui-bottomsheet:** `navigationBarColor` option, `closeBottomSheet()` resolves once the sheet is gone ([0ec64e4](https://github.com/nativescript-community/ui-native-components/commit/0ec64e4eceffff73722e00d5a1f6e5b5c4c6eeab))

### Bug Fixes

* **ui-segmentedbar:** select the `selectedIndex` again when the items are replaced ([1b5c88e](https://github.com/nativescript-community/ui-native-components/commit/1b5c88e9f95f3af096c5c4114fc5dd73eda0050e))

## [1.11.0](https://github.com/nativescript-community/ui-native-components/compare/v1.10.0...v1.11.0) (2026-12-18)

### Features

* **svelte5:** type and register the tabs and bottom navigation elements ([b731a75](https://github.com/nativescript-community/ui-native-components/commit/b731a75692d532c730029a0d85ff6112c0188f37))

### Bug Fixes

* **ui-bottomsheet:** android: back works on API 33+ ([46af12c](https://github.com/nativescript-community/ui-native-components/commit/46af12c902b1891a48663743eecfa118af189b2c))

## [1.10.0](https://github.com/nativescript-community/ui-native-components/compare/v1.9.1...v1.10.0) (2026-12-17)

### Features

* **svelte5:** add a `register()` per package and export the attribute types ([e1abdb8](https://github.com/nativescript-community/ui-native-components/commit/e1abdb869d82dbb25ce94d6aaeb8552b8d732f1e))
* **svelte5:** add a register() to the svelte5 entry of each package and document custom tag names ([7a2dd80](https://github.com/nativescript-community/ui-native-components/commit/7a2dd80021abeb3eaa9fa69893ab42c8fb0e5c17))
* **svelte5:** type the attributes of progress, slider, switch, checkbox, activityindicator, segmentedbar and bottomsheet ([835b05a](https://github.com/nativescript-community/ui-native-components/commit/835b05acb399af541cdd9052afeea83db3f4654f))
* **svelte5:** type the attributes of the button, text, search, fab, card, surface, toolbar views ([bbf31f5](https://github.com/nativescript-community/ui-native-components/commit/bbf31f5cdd3c4bbce5bd2584ef886f76fdd10b41))
* **svelte5:** type the attributes of the core, appbar and refreshlayout views ([6906d9b](https://github.com/nativescript-community/ui-native-components/commit/6906d9bbfab22040ae20346a06ace95606df4815))
* **ui-bottomsheet:** android: grabberOverlaysContent and clipToShape, one grabber after a restart ([893cbd2](https://github.com/nativescript-community/ui-native-components/commit/893cbd277c43d11c98b9076c83797f6f557eed69))

## [1.9.1](https://github.com/nativescript-community/ui-native-components/compare/v1.9.0...v1.9.1) (2026-12-16)

### Features

* **ui-bottomsheet:** ignoreBottomSafeArea on Android ([85dc20b](https://github.com/nativescript-community/ui-native-components/commit/85dc20ba81c4f9e3b5db5647d131184b87d020fb))

## [1.9.0](https://github.com/nativescript-community/ui-native-components/compare/v1.8.2...v1.9.0) (2026-12-10)

### Features

* **ui-appbar:** accept a function as menu, computed when it opens ([064156c](https://github.com/nativescript-community/ui-native-components/commit/064156cb8663dbf50bfefbef85858fe1235dad06))

## [1.8.2](https://github.com/nativescript-community/ui-native-components/compare/v1.8.1...v1.8.2) (2026-12-08)

### Bug Fixes

* **ui-bottomsheet:** dismiss on outside tap with disableDimBackground on iOS ([c870a72](https://github.com/nativescript-community/ui-native-components/commit/c870a723b26e9e63d2b925b9f2f7c59aff2a41ee))

## [1.8.1](https://github.com/nativescript-community/ui-native-components/compare/v1.8.0...v1.8.1) (2026-12-07)

### Bug Fixes

* **ui-textview:** apply selectable on Android without calling the TextInputLayout ([7964a8e](https://github.com/nativescript-community/ui-native-components/commit/7964a8e52036859cf23717276ad34d5740b006d2))

## [1.8.0](https://github.com/nativescript-community/ui-native-components/compare/v1.7.0...v1.8.0) (2026-11-30)

### Features

* **ui-appbar:** add the titleTap event ([8463cf0](https://github.com/nativescript-community/ui-native-components/commit/8463cf0125992db37c5e87b4fd0b7ad835c77766))

### Bug Fixes

* **release:** stage package READMEs in commit_readme_doc_changes ([f179c87](https://github.com/nativescript-community/ui-native-components/commit/f179c878b862f2e260fd62a3538711c1e4e8c4ac))
* **ui-appbar:** tap the collapsed large title, hideWhenTitleCollapsed ([7611675](https://github.com/nativescript-community/ui-native-components/commit/7611675881c80196936c2d268c5434ea9581e171))
* **ui-textview:** make touches, selection and blur work on Android ([008301b](https://github.com/nativescript-community/ui-native-components/commit/008301b5bb600209a9e6420d7e5cf1a13a43d710))

## [1.7.0](https://github.com/nativescript-community/ui-native-components/compare/v1.6.8...v1.7.0) (2026-11-26)

### Features

* **svelte:** add a Svelte 5 binding for ui-appbar in svelte5/ ([3b95b29](https://github.com/nativescript-community/ui-native-components/commit/3b95b29a10cd703b0e7b88ee141fcf3b99884dce))
* **svelte:** add a Svelte 5 binding in svelte5/ ([286661a](https://github.com/nativescript-community/ui-native-components/commit/286661a460b01709d9420a8258d6e461a0fc396a))
* **svelte:** build the svelte5/ bindings against svelte-native 5 ([2c655cc](https://github.com/nativescript-community/ui-native-components/commit/2c655cce569e9d9980ec6d9ed125071ae9c58998)), references [#36](https://github.com/nativescript-community/ui-native-components/issues/36)

## [1.6.8](https://github.com/nativescript-community/ui-native-components/compare/v1.6.7...v1.6.8) (2026-11-22)

### Bug Fixes

* **release:** keep working tree clean for lerna-lite >= 5.7 ([bd9d170](https://github.com/nativescript-community/ui-native-components/commit/bd9d1706c6ca5605c069fd33cf91361f45e72f4b))

## [1.6.7](https://github.com/nativescript-community/ui-native-components/compare/v1.6.6...v1.6.7) (2026-11-22)

**Note:** Version bump only for package @nativescript-community/ui-native-components

## [1.6.6](https://github.com/nativescript-community/ui-native-components/compare/v1.6.5...v1.6.6) (2026-11-22)

### Bug Fixes

* **ui-dialogs:** keep ios alerts in place and closable under modals ([15c3d60](https://github.com/nativescript-community/ui-native-components/commit/15c3d6056e4199c601b083ccad1c63dd2c0d7319))

## [1.6.5](https://github.com/nativescript-community/ui-native-components/compare/v1.6.4...v1.6.5) (2026-11-18)

### Bug Fixes

* **ui-appbar:** follow the collapse of a lifting bar with the color of the status bar area on android ([e04da1c](https://github.com/nativescript-community/ui-native-components/commit/e04da1cb595b10f0ba2102bb8d1ee0ca26611bb0))
* **ui-dialogs:** keep an alert laid out and in place on ios when another alert is over it or a modal closes ([d607fca](https://github.com/nativescript-community/ui-native-components/commit/d607fcab2680ccea8261dea2d0bf552eb592624b))
* **ui-dialogs:** keep the alert out of sight and unghosted when it is shown again at the origin on ios ([b9e4dd5](https://github.com/nativescript-community/ui-native-components/commit/b9e4dd5a4b020eb2007e7f8e0066c9eb1e85fa76))

## [1.6.4](https://github.com/nativescript-community/ui-native-components/compare/v1.6.3...v1.6.4) (2026-11-18)

### Bug Fixes

* **ui-appbar:** glass item option on iOS 26, remove the collapsing dummy view on Android ([2133996](https://github.com/nativescript-community/ui-native-components/commit/2133996d1b35f315081a7a3a69d920212703edc3))

## [1.6.3](https://github.com/nativescript-community/ui-native-components/compare/v1.6.2...v1.6.3) (2026-11-16)

**Note:** Version bump only for package @nativescript-community/ui-native-components

## [1.6.2](https://github.com/nativescript-community/ui-native-components/compare/v1.6.1...v1.6.2) (2026-11-16)

### Bug Fixes

* **ui-core:** keep the font of an attributed title run on ios button configurations ([a9e5bb6](https://github.com/nativescript-community/ui-native-components/commit/a9e5bb6ee5097cee815d143ace5481d77c495192))
* **ui-core:** keep the ripple together with the border foreground on android ([e3ab7f7](https://github.com/nativescript-community/ui-native-components/commit/e3ab7f702f11625440645a54a1b8076602659be2))

## [1.6.1](https://github.com/nativescript-community/ui-native-components/compare/v1.6.0...v1.6.1) (2026-11-12)

### Bug Fixes

* **ios:** keep the large title when a page comes back and use the system subtitle look ([7f998f2](https://github.com/nativescript-community/ui-native-components/commit/7f998f25dff049078411ac6769b0c059f02b26ab))

## [1.6.0](https://github.com/nativescript-community/ui-native-components/compare/v1.5.2...v1.6.0) (2026-11-10)

### Features

* **ui-appbar:** add transitionDuration and the font props of the title and the subtitle ([af12f0e](https://github.com/nativescript-community/ui-native-components/commit/af12f0eb05e41cda766dc66b56c3d5cb2e99067f))

### Bug Fixes

* **ui-appbar:** do not copy the css font of the bar to the subtitle on iOS ([f84abed](https://github.com/nativescript-community/ui-native-components/commit/f84abed1aea6116d4fa2beb20ca18c2ffb36b317))
* **ui-appbar:** do not pull the content of a pushed page before iOS 26 ([0f5454e](https://github.com/nativescript-community/ui-native-components/commit/0f5454efeef7abac0d926f5f620bbdc4db4e011d))
* **ui-appbar:** hide the empty bottom toolbar and float its buttons before iOS 26 ([d6fee6c](https://github.com/nativescript-community/ui-native-components/commit/d6fee6c705272c5ae9fe373f721a45d9cd71163b))
* **ui-appbar:** keep the large title of a pushed page with a subtitle on iOS ([ca21b23](https://github.com/nativescript-community/ui-native-components/commit/ca21b23663dbc54d7d85ae0a0529f9b2043f3b85))
* **ui-appbar:** show the bottom buttons as capsules before iOS 26 ([b31fa7c](https://github.com/nativescript-community/ui-native-components/commit/b31fa7cbd4b528d8297f3818f835477372ffa766))
* **ui-appbar:** update the title colors of the page when the color changes on iOS ([d8b2066](https://github.com/nativescript-community/ui-native-components/commit/d8b2066694e7b9e2a4f4b3ae1bf192d60611f4ae))

## [1.5.2](https://github.com/nativescript-community/ui-native-components/compare/v1.5.1...v1.5.2) (2026-11-06)

### Bug Fixes

* **ui-appbar:** pin the scroll target of the page under the bars on iOS ([afc9f31](https://github.com/nativescript-community/ui-native-components/commit/afc9f31d1c0fb6d8bd7e6eaebba55fae33d9f0aa))

## [1.5.1](https://github.com/nativescript-community/ui-native-components/compare/v1.5.0...v1.5.1) (2026-11-06)

### Bug Fixes

* **ui-appbar:** show the inline title from the scroll offset on iOS ([ef2f1d4](https://github.com/nativescript-community/ui-native-components/commit/ef2f1d4aca563b5db69d9913527b46d98f09f362))

## [1.5.0](https://github.com/nativescript-community/ui-native-components/compare/v1.4.2...v1.5.0) (2026-11-04)

### Features

* **ui-appbar:** add bottomBarColor, bottomBarBackgroundColor and isEnabled ([68bd368](https://github.com/nativescript-community/ui-native-components/commit/68bd368bf1ee63e21624b2c91ea277264bdb6779))
* **ui-bottomsheet:** add keepStatusBarStyle on Android ([6ad4813](https://github.com/nativescript-community/ui-native-components/commit/6ad48139bc40668a5c1344ea23c2f04a1ece6a6c))
* **ui-menu:** add a trailing action to menu items ([0231789](https://github.com/nativescript-community/ui-native-components/commit/0231789608ffd34b6ca18b7726d0e5934ce529bd))
* **ui-segmentedbar:** add apportionsSegmentWidthsByContent and item width ([67264b9](https://github.com/nativescript-community/ui-native-components/commit/67264b9fc96e712e42e305df0619ebb5583bba0f))

### Bug Fixes

* **ui-segmentedbar:** size the Android segments to their content ([2adada4](https://github.com/nativescript-community/ui-native-components/commit/2adada421220dd12c868ef83d198ea296f029136))

## [1.4.2](https://github.com/nativescript-community/ui-native-components/compare/v1.4.1...v1.4.2) (2026-10-30)

**Note:** Version bump only for package @nativescript-community/ui-native-components

## [1.4.1](https://github.com/nativescript-community/ui-native-components/compare/v1.4.0...v1.4.1) (2026-10-30)

### Features

* **ui-core:** accept a native rich text where a formatted text is expected ([f307532](https://github.com/nativescript-community/ui-native-components/commit/f307532feadd3c848377045772a92e2815f7c5cf))

### Bug Fixes

* **ui-button:** size the `res://` icon of an Android button with its font size ([b09d64e](https://github.com/nativescript-community/ui-native-components/commit/b09d64e329c3b31e5b10b3707458ef2c8cd7d4b2))
* **ui-button:** update the size of the `res://` icon when the font size changes ([16c3192](https://github.com/nativescript-community/ui-native-components/commit/16c3192e1b6a1764d01fe1014f19ccbeffb56a85))

## [1.4.0](https://github.com/nativescript-community/ui-native-components/compare/v1.3.0...v1.4.0) (2026-10-29)

### Features

* **ui-menu:** add titled sections and toggle items, draw the Android menu as Material 3 Expressive ([9abfe49](https://github.com/nativescript-community/ui-native-components/commit/9abfe491312687765cf9a24736ea8d0bdbd8be57))

### Bug Fixes

* **android:** follow a theme change with the icons of the app bar and the label of the FAB ([c3668a9](https://github.com/nativescript-community/ui-native-components/commit/c3668a948659a6649e89814fb321a2e1293f678f))
* **ui-appbar:** declare ViewPropertyAnimator for the hide on scroll of the Android bar ([c466c65](https://github.com/nativescript-community/ui-native-components/commit/c466c65157381057ac535bba0b552b5f8619ff30))
* **ui-appbar:** let content scroll under translucent bars on iOS ([abfae38](https://github.com/nativescript-community/ui-native-components/commit/abfae381d6c9ab0701f89eaa7b875b4021ae79d9))

## [1.3.0](https://github.com/nativescript-community/ui-native-components/compare/v1.2.0...v1.3.0) (2026-10-29)

### Features

* **ui-floatingactionbutton:** add shrinkOnScroll ([1143833](https://github.com/nativescript-community/ui-native-components/commit/1143833a9249b6e8e67dd5a6a5b8834b665532ce))

## [1.2.0](https://github.com/nativescript-community/ui-native-components/compare/v1.1.0...v1.2.0) (2026-10-29)

### Features

* **android:** load `res://` vector drawables in menu items and buttons ([caa3605](https://github.com/nativescript-community/ui-native-components/commit/caa3605ca61224827c70c6778f9026397210d502))
* **ui-appbar:** add a color to bottom items ([5863732](https://github.com/nativescript-community/ui-native-components/commit/58637322dd5a352c6e386c23c640fbf5a6b837ac))
* **ui-bottomsheet:** userInterfaceStyle option and a shield for the outside tap (iOS) ([8b837f9](https://github.com/nativescript-community/ui-native-components/commit/8b837f9a008762bafc1fced51aa505d00accd188))

### Bug Fixes

* **android/ui-menu:** scale the popup from the corner of its anchor ([4fb60cf](https://github.com/nativescript-community/ui-native-components/commit/4fb60cf9860bacf86f40571664d2d2c6f316ab36))
* **android:** read the theme attributes of segmentedbar, toolbar and searchbar by name ([cce4d89](https://github.com/nativescript-community/ui-native-components/commit/cce4d893cdd01bab96bb0e4caa0a39f2f2d917e9))
* **ui-appbar:** put the floating toolbar above the navigation bar on Android ([779c9df](https://github.com/nativescript-community/ui-native-components/commit/779c9dffd67b127e667b7dd219918348b89c2f08))
* **ui-bottomsheet:** let the outside tap dismiss an undimmed sheet on iOS ([2a7867f](https://github.com/nativescript-community/ui-native-components/commit/2a7867f20bc3f7773a853eab3a8da75f24445ff3))
* **ui-floatingactionbutton:** load res:// vector drawables as icon on Android ([83f29e4](https://github.com/nativescript-community/ui-native-components/commit/83f29e44890d6681b743366f70a3daf08340b384))
* **ui-surface:** read the Android theme colors without the R classes ([cdff719](https://github.com/nativescript-community/ui-native-components/commit/cdff71950f162dd930827d9fe45ca75cec34903b))

## [1.1.0](https://github.com/nativescript-community/ui-native-components/compare/v1.0.4...v1.1.0) (2026-10-24)

### Features

* **ui-appbar:** add inline search, floating bottom toolbar and platform fixes ([a27a005](https://github.com/nativescript-community/ui-native-components/commit/a27a005c875f2c590207b7c6f983abae348059ad))

### Bug Fixes

* **ui-menu:** declare PopupMenu listener classes for Android ([8b4953a](https://github.com/nativescript-community/ui-native-components/commit/8b4953a74615ee21056cc49d8ff32e61e48e1270))

## [1.0.4](https://github.com/nativescript-community/ui-native-components/compare/v1.0.3...v1.0.4) (2026-10-22)

### Bug Fixes

* **ui-core:** refresh the iOS button configuration after the title is set ([bb1572a](https://github.com/nativescript-community/ui-native-components/commit/bb1572ac8c1c8d12b43dc397adca977f8ec0d914))

## [1.0.3](https://github.com/nativescript-community/ui-native-components/compare/v1.0.2...v1.0.3) (2026-10-22)

### Bug Fixes

* **ui-activityindicator:** apply the requested size to the Android indicator ([4a4c875](https://github.com/nativescript-community/ui-native-components/commit/4a4c87587e772e083f03552d832bea718aa7a9f2))
* **ui-card:** honor shape and elevation on Android ([d0a4cf1](https://github.com/nativescript-community/ui-native-components/commit/d0a4cf17d52e7d631459f37d7e2b45b164ca4de7))
* **ui-snackbar:** ship nativescript.config.ts in the package ([2697b7e](https://github.com/nativescript-community/ui-native-components/commit/2697b7eb7fd74216931190390c5f1e863cffa34e))

## [1.0.2](https://github.com/nativescript-community/ui-native-components/compare/v1.0.1...v1.0.2) (2026-10-20)

### Bug Fixes

* **android:** look up material attr and id ints by name instead of R reflection ([59ca829](https://github.com/nativescript-community/ui-native-components/commit/59ca8292ed801864802cff3b31b6fee05f9bcbfd))

## [1.0.1](https://github.com/nativescript-community/ui-native-components/compare/v1.0.0...v1.0.1) (2026-10-19)

### Features

* **ui-bottomsheet:** bottom card with detents on Mac Catalyst ([1a1830c](https://github.com/nativescript-community/ui-native-components/commit/1a1830c51e34d513bb48bd6225e0e95d728dd61b))

### Bug Fixes

* **android:** complete native-api-usage.json and read R attrs without R ([1a5c054](https://github.com/nativescript-community/ui-native-components/commit/1a5c05442dac31e3bc0277ffc49fb5672bf01705))
* **dialogs:** stop showUIAlertController reading isAlertController of a null controller ([922840c](https://github.com/nativescript-community/ui-native-components/commit/922840c2078008bbc1e94dbb8b961339f8226888))

## 1.0.0 (2026-10-18)

### Features

* **bottom-navigation:** iOS 26 minimizeBehavior and accessory (custom view) for the tab bar ([859900a](https://github.com/nativescript-community/ui-native-components/commit/859900a298a6674edd64a8f42eff170d1e7857a0))
* **bottom-navigation:** iOS search tab (UISearchTab) with integrated search field, results view and events ([bd80526](https://github.com/nativescript-community/ui-native-components/commit/bd805264ad3475c4c7efa4893adcd1a4a003810a))
* **bottomsheet:** detents, initial/programmatic detent, grabber, corner radius, iOS sheet options ([a28d0b1](https://github.com/nativescript-community/ui-native-components/commit/a28d0b1cc9eb6562f6a8332ef8ad1bf0b9b14bf8))
* **bottomsheet:** largestUndimmedDetentIndex, onWillDismiss/onDismissAttempt, nested scrolling for lists (ui-collectionview demo) ([f125e22](https://github.com/nativescript-community/ui-native-components/commit/f125e22f12bf1d8a8d6d3231a1a3750b990f267d))
* **card,surface:** add ui-card (MaterialCardView / grouped surface) and ui-surface (M3 surface / Liquid Glass) ([d98b34f](https://github.com/nativescript-community/ui-native-components/commit/d98b34f593687235582609c40313c7f338ee1e80))
* **core,menu,segmentedbar:** custom icons from spans (renderFormattedTextToImageSource) ([c51223c](https://github.com/nativescript-community/ui-native-components/commit/c51223cd0c0fcef9375cc236f78706f8094f0e44))
* **datetimepicker:** add ui-datetimepicker (Material 3 pickers on Android, UIDatePicker in a sheet on iOS) ([b026846](https://github.com/nativescript-community/ui-native-components/commit/b0268469cf4559ff64b1a7d39d11c4e0b71c8d57))
* hideOnScroll for the floating action button and bottom navigation bar, app bar docs ([db77d43](https://github.com/nativescript-community/ui-native-components/commit/db77d43097eb1188a053420d955264ad842059d5))
* Material 1.14 / Material 3 Expressive (wavy indicators) and edge-to-edge demo ([9fb8637](https://github.com/nativescript-community/ui-native-components/commit/9fb8637820b0c021677342a9bd95da33d3f2847c))
* **menu:** add ui-menu (Material PopupMenu on Android, native UIMenu on iOS) ([d9ecf90](https://github.com/nativescript-community/ui-native-components/commit/d9ecf9052e8c8869b780e27fb1d44e1f4ef813e9))
* **menu:** placement option (above/below, start/end), subtitle on Android ([39bebbd](https://github.com/nativescript-community/ui-native-components/commit/39bebbdbba1e942e7d701a0e48fbcf035ebf3810))
* native-api-usage.json for every package on Android and iOS ([cfd7dcc](https://github.com/nativescript-community/ui-native-components/commit/cfd7dcc4b996b02319cfacee233bc56c29df70e4))
* **pulltorefresh:** add ui-pulltorefresh (top and bottom, reverseLayout aware) and more date/time picker options ([c2b64ea](https://github.com/nativescript-community/ui-native-components/commit/c2b64eadd02015337c7e3729a48242c0e946d712))
* **searchbar,checkbox:** add ui-searchbar (M3 pill / UISearchBar) and ui-checkbox (MaterialCheckBox / SF Symbols, indeterminate) ([f2f56e7](https://github.com/nativescript-community/ui-native-components/commit/f2f56e7ebe38bb57fab7f142f9b0151fa680d6ec))
* **searchbar,textfield:** formattedHint/formattedText spans; fix borders/radius on switch, slider, progress, search bar; checkbox padding; styling audit demo ([a1de1aa](https://github.com/nativescript-community/ui-native-components/commit/a1de1aaf6d1b6659719779ff5a09777e546f751c))
* **segmentedbar,tabs:** rich text (formattedText/spans) with optional @nativescript-community/text ([a7cfb7d](https://github.com/nativescript-community/ui-native-components/commit/a7cfb7ddc7708f1835f29e0f0671d2b260b2d1e6))
* **segmentedbar:** add ui-segmentedbar with icon items (MaterialButtonToggleGroup / UISegmentedControl) ([df8b6fb](https://github.com/nativescript-community/ui-native-components/commit/df8b6fb0e5d966f9113b4207af3dd0c5548fc728))
* svelte demo app ([741b406](https://github.com/nativescript-community/ui-native-components/commit/741b406c639270e93c0fb68ec5974bc354404bf9))
* **tabs:** add ui-tabs with UISegmentedControl on iOS and MaterialTabs on Android ([ff34742](https://github.com/nativescript-community/ui-native-components/commit/ff34742abb9225b61daa4967cfe7b3a7aaecfc53))
* **toolbar:** add ui-toolbar (MaterialToolbar / UINavigationBar) with sys, font and spans icons ([43116c6](https://github.com/nativescript-community/ui-native-components/commit/43116c6194b5e80f32a853ef8e68be84bf93a101))
* ui-* components, Material 3 on Android and native UIKit on iOS ([42e3ddd](https://github.com/nativescript-community/ui-native-components/commit/42e3dddb222da766c2eca35ee248dfda2e63172c))
* **ui-appbar:** a view inside an appBarItem is its actionView (uibutton in the bar) ([dcb9a7f](https://github.com/nativescript-community/ui-native-components/commit/dcb9a7f4fbeb04955558ce42408fca079a78467c))
* **ui-appbar:** action items with menu / prominent, search (UISearchController / SearchView) ([5b59641](https://github.com/nativescript-community/ui-native-components/commit/5b596415b3891ed375a6969f57f1e006f750c200))
* **ui-appbar:** Android searchMode=bar (Material 3 SearchBar + SearchView, searchContent) ([5bae2cb](https://github.com/nativescript-community/ui-native-components/commit/5bae2cbfffa68586779e4c569bb4152c43d5f54b))
* **ui-appbar:** AppBar (size, scroll behavior, subtitle, spans, translucent, scrollTarget) for Android and iOS ([75f8aee](https://github.com/nativescript-community/ui-native-components/commit/75f8aee2a5c513de549345083051499566016287))
* **ui-appbar:** AppPage spike (Coordinator nested in the Page root, gesturehandler compatible) ([0c063c3](https://github.com/nativescript-community/ui-native-components/commit/0c063c33b1c5c875605642ac81406d4778c9dbe4))
* **ui-appbar:** badges on items and bottom items, iOS 26 searchPlacement ([d262fb5](https://github.com/nativescript-community/ui-native-components/commit/d262fb588cb30842eeb237fe00184d06a945eea1))
* **ui-appbar:** bottomItems (UIToolbar / BottomAppBar), inline title of collapsed pushed large titles on iOS ([baab2b7](https://github.com/nativescript-community/ui-native-components/commit/baab2b79a134c7f717cd31179d4fd0d0ad0069c3))
* **ui-appbar:** page overlay, hide for large bars, translucent bar with content under it (iOS blur, Android tint) ([05e7a88](https://github.com/nativescript-community/ui-native-components/commit/05e7a88372a2b78404f3069acc01678596ef74e7))
* ui-bottomnavigationbar, Material 3 NavigationBar on Android and native UITabBar on iOS ([e103554](https://github.com/nativescript-community/ui-native-components/commit/e103554a934686b49273a45c7e6ae6420988aa40))
* ui-core-tabs and ui-bottom-navigation ([cd08d7a](https://github.com/nativescript-community/ui-native-components/commit/cd08d7ac8507241ddafa2bb3bda6afa47627a62c))
* **ui-snackbar:** iOS snackbar with liquid-toasts (SwiftUI Liquid Glass) ([ec93fd7](https://github.com/nativescript-community/ui-native-components/commit/ec93fd7067b2a7b779bdf9a094c25a7ac8b22693))
* **ui-snackbar:** position option (top|bottom) on iOS ([a19bc8f](https://github.com/nativescript-community/ui-native-components/commit/a19bc8f5e4bf23ffc79de4022243f3b18f74c770))

### Bug Fixes

* **android:** rename native package, layouts and styles so they coexist with ui-material-* ([ff8c61e](https://github.com/nativescript-community/ui-native-components/commit/ff8c61e8c26ca2f7a85e4f7fefdd8d860c98bcc1))
* **bottom-navigation:** build the search tab when the strip items are loaded instead of a timer ([9c390eb](https://github.com/nativescript-community/ui-native-components/commit/9c390ebbc5ceabd7ffcd058a761e4e3769d35e15))
* **bottomnavigationbar:** iOS labels laid out for the real size when the bar gets its width ([7dfe7fa](https://github.com/nativescript-community/ui-native-components/commit/7dfe7fa6606299b329c151ecee579b98d9b6fe28))
* **bottomnavigationbar:** restore the selection on the main queue instead of a JS timer ([d1d55a8](https://github.com/nativescript-community/ui-native-components/commit/d1d55a86eeb91216116840e99d0d959b8b7f048f))
* **bottomsheet:** tap outside dismisses with an undimmed detent on iOS; demo content uses the sheet background ([732d944](https://github.com/nativescript-community/ui-native-components/commit/732d9441aa51a6f37c13d2ecec07a5881c53258c))
* **surface:** iOS measure includes the padding (icons were shifted down) ([0fe73df](https://github.com/nativescript-community/ui-native-components/commit/0fe73df194fe09d2d7666c32f6efd990af0d3376))
* **tabs:** keep Material 3 theme colors on Android tabs ([ea26382](https://github.com/nativescript-community/ui-native-components/commit/ea26382ce9515b9c396c9790d28fedc21334071b))
* **ui-appbar:** Android bar surface, modern tinted icons, lift, translucent small/large, keyboard and search layout ([c08c549](https://github.com/nativescript-community/ui-native-components/commit/c08c54918c0cc3f61f4a3dc08c30705bd4ab650c))
* **ui-appbar:** Android hide follows list scroll immediately, more see-through translucent bar ([0d7b859](https://github.com/nativescript-community/ui-native-components/commit/0d7b859200aec1876ced6da31ecfaccc1a290aec))
* **ui-appbar:** cover the status bar area of a hidden Android bar ([09b8e18](https://github.com/nativescript-community/ui-native-components/commit/09b8e18aaa0642b86c0149408f26d81094b1ac3e))
