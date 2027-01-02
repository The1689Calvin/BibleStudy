# BibleStudy

[Illustrated studies for personal and family worship](https://the1689calvin.github.io/BibleStudy/)

## Adding a study

Start with an existing study folder. Give the new study its own illustrations, readings and commentary. Keep the shared reader after the study's own readings in the page head.

```html
<script defer src="readings.js"></script>
<script defer src="../reader.js?v=9"></script>
```

The shared reader loads the LSB passage viewer and its styles automatically. Write references as plain text in the outline, readings, questions, prayers and commentary. No separate popup code or hand-written verse links are needed.

- Put the passage in the study heading (`.brand h1`). Use a full reference such as `Ephesians 2:8-10`. The book icon uses this heading by default. If the template sets `data-passage` for a longer reading, update or remove that override.
- Give each reading a `range` such as `2:9` or `2:10a`. A short reference like `verse 9` uses the active reading's chapter. Use the full book, chapter and verse for cross-references.
- In the homepage card, keep the reference in the heading and the Begin study link separate. Keep references outside navigation links and buttons.
- Check a reference in the outline and a reflection. Closing the LSB window should return you to the same spot. The verses load from LSBible.org when opened.

The library and readers share the parchment, EB Garamond fonts, and Bible emblem in `assets/`. Design a new engraving for each reading around its particular words and theme. Save it in `assets/plates/` (currently 750 by 494 WebP). Include descriptive alt text and the actual dimensions. Keep the entire composition visible. Keep the views, navigation stops, and readings in matching order. Use relative paths when linking the reader stylesheet and artwork.
