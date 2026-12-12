# Architecture

Public API: `nepali_translit.translit(text, mode='lenient', user_dict=None)`.

1. Scanner preserves URLs, braces, numbers and non-Latin symbols.
2. User dictionary overrides built-in dictionary.
3. Dictionary resolves known lexical exceptions.
4. Longest-match mappings transliterate remaining tokens.
5. Strict/lenient modes select spelling conventions.

Canonical mapping and dictionary files live in `data/` and are packaged with the Python distribution.

## Browser personal dictionary

The browser app stores user-selected word outputs in localStorage under the versioned app-specific key `nepali-translit:user-dictionary:v1`. Keys and values are validated on load; corrupt, blocked or unavailable storage falls back to built-in conversion without crashing. Users can reset this app's personal dictionary without clearing unrelated site storage. Entries remain on that browser/device and are not synchronized. The app does not send typed text or personal dictionary entries to a server.
