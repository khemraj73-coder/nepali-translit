# Nepali Translit — Engine & Browser Performance Plan

**Status:** Static source audit completed; profiling and implementation pending.  
**Branch:** `perf/engine-browser-memory-audit`  
**Architecture:** Dependency-free Python library/CLI plus local JavaScript browser typing pad.

## Preserve the lightweight core

Keep the zero-runtime-dependency Python engine and its data-driven mapping/dictionary. The package should remain usable as a small library and CLI without GUI dependencies. Browser typing stays local and should not need a large framework.

## Source audit

- The engine loads JSON mapping, dictionary and orthography data through an `lru_cache(maxsize=4)`, avoiding repeated disk reads while bounding cache entries.
- Tokenization currently sorts mapping keys by descending length when called; this is a candidate hot path for repeated word conversion.
- The dictionary and correction tables are data-driven and licensed/attributed; do not remove or silently regenerate them.
- The Python package declares no mandatory runtime dependencies. GUI dependencies are optional.
- Browser demo logic is separate from the core package and keeps user dictionary preferences in browser-local storage.

## Optimization rules

1. Profile realistic sentence and paragraph typing before changing tokenization.
2. If key sorting is a measured hotspot, precompute immutable sorted keys once per loaded mapping and invalidate only when data changes.
3. Avoid repeated dictionary deserialization or duplicate large copies of the same JSON maps.
4. Keep transliteration deterministic, Unicode-correct and side-effect-free.
5. Bound browser input/output work for very large pasted text; avoid rerendering unrelated controls on each keystroke.
6. Preserve custom word dictionary isolation and clear/reset behavior.
7. Keep Python core independent of GUI/web frameworks and retain optional dependencies.
8. Do not change spelling preferences, licensed dictionary data or orthography corrections as a performance-only change.

## Measurement

Benchmark cold import, warm conversion, single words, 100-word paragraphs and 10,000-character pasted text in strict and lenient modes. Record Python version, OS, CPU, input size, throughput and peak memory. For the browser pad, measure input-to-paint, memory after repeated long inputs, and mobile responsiveness.

## Acceptance gates

- Identical output across all existing regression vectors and both modes.
- No changes to dictionary preference or attribution data.
- No unbounded memory growth across repeated conversions.
- No runtime dependency added to the Python core.
- Browser typing remains responsive on ordinary mobile devices.

## Safe sequence

Capture baseline; profile sorting/tokenization; optimize only proven hotspots; run pytest, lint/build and browser Chromium smoke tests; compare outputs byte-for-byte against baseline fixtures. No release or PyPI publish until CI and release verification pass.

## Non-goals

No Rust rewrite, no mandatory dependency, no linguistic rule changes, and no performance claims without benchmark evidence.