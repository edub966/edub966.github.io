# Erik Woods · portfolio

Personal site for Erik Woods, Computer Engineering at the University of Florida. Static HTML, CSS and a little JavaScript, published with GitHub Pages from the root of `main`.

```text
index.html            all content
css/styles.css        design tokens, layout, responsive rules
js/main.js            hero oscilloscope trace, scroll reveals, archive filter
assets/favicon.svg
assets/images/        real project figures and screenshots
```

Run locally with any static server:

```bash
python3 -m http.server 8000
```

## Design notes

- Palette: chalk paper `#f1f2ee`, ink `#0c0d10`, one accent, cobalt `#2433ff`.
- Type: Archivo (variable width, set very wide for display and narrow for numbers) and Martian Mono for labels, loaded from Google Fonts.
- The hero canvas draws a square wave that relaxes into an analog signal through the name. It pauses off-screen and draws a still frame under `prefers-reduced-motion`.

## Editing content

- **Featured project**: copy an `<article class="proj">` block. Each has a rule line, text column (hook, paragraph, two `readouts`, stack, link) and a visual. Keep numbers to what the repository's README or reports actually show.
- **Archive row**: copy an `<li>` in `.rows`. `data-category` takes `hardware`, `systems`, `data`, or several separated by spaces; the filter reads it automatically.
- **Experience**: copy an `<li class="exp__item">`.
