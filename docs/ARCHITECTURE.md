# Architecture

Public API: nepali_translit.translit(text, mode='lenient', user_dict=None).

1. Scanner preserves URLs, braces, numbers and non-Latin symbols.
2. User dictionary overrides built-in dictionary.
3. Dictionary resolves known lexical exceptions.
4. Longest-match mappings transliterate remaining tokens.
5. Strict/lenient modes select spelling conventions.

Canonical mapping and dictionary files live in data/ and are packaged with the Python distribution.
