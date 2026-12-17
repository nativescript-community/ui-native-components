/**
 * SearchBar augmented with `variant`. Same API as the core SearchBar (`text`, `hint`, `submit` and `clear` events...).
 * Android: Material 3 search bar look. iOS: native UISearchBar (Liquid Glass on iOS 26+).
 * @module @nativescript-community/ui-searchbar
 */

import { SearchBar as CoreSearchBar } from '@nativescript/core';
import { SearchBarProperties, SearchBarVariant } from './index-common';
export { SearchBarProperties, SearchBarVariant };

export interface SearchBar extends SearchBarProperties {}
export class SearchBar extends CoreSearchBar {}
