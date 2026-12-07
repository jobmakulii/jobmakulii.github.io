# jobmakulii.github.io

Personal site for **Makulii** — systematic trader, developer and designer.

Static HTML, CSS and JavaScript with no build step. Hosted for free with GitHub Pages at <https://jobmakulii.github.io>.

## Local preview

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Structure

```text
.
├── index.html      # page content
├── styles.css      # layout, theme and responsive styles
├── script.js       # nav, scroll reveal, copy email
├── assets/
│   ├── favicon.svg
│   └── certificates/
│       └── pip-collector.png
└── .nojekyll       # serve files directly, no Jekyll processing
```

## Adding certificates

1. Add the image under `assets/certificates/`.
2. Duplicate the `<figure class="cert-card">` block in `index.html`.
3. Update the `src`, `alt`, firm name and certificate title.
