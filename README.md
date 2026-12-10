# haleylehew.github.io: book redesign (work in progress)

Static site for GitHub Pages. This branch (`book-redesign`) restarts the site as a sketched, open book on a desk.

## Local preview

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

- `index.html`: links to the three mockups
- `mockups/book.js`: shared content (chapters), table of contents, page turning, line-boil effect
- `mockups/riso.html`: Option A, two-ink risograph desk seen from above
- `mockups/lamplight.html`: Option B, night desk under a lamp
- `mockups/cutout.html`: Option C, flat cut-paper with thumb-index tabs
- `.nojekyll`: prevents GitHub Pages from processing with Jekyll

The previous site (knowledge map and project pages) is saved on the `wip-knowledge-map` branch.
