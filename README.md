# Harsha's portfolio

A single-page site in plain HTML, CSS and JavaScript. There is nothing to install or build.

## View it

Double-click `index.html`.

## Change it

| To change | Edit |
|-----------|------|
| Text, projects, links, skills | `index.html` |
| Colours and fonts | the `:root` block at the top of `css/styles.css` |
| Background graph | `js/graph.js` (its nodes come from the Skills list in `index.html`) |
| Cursor ring, link labels, magnetic links | `js/cursor.js` |
| Statement reveal and nav highlight | `js/page.js` |
| Résumé | replace `resume.pdf` with a fresh export of the Overleaf project "AI resume" |
| Link preview when shared | the `og:` tags in `index.html` and `og.png` (a 1200x630 screenshot of the top of the page) |

Two attributes switch on the cursor effects for any element:

- `data-cursor="Some label"` shows that label beside the cursor.
- `data-magnetic` makes the element lean toward the cursor.

## Publish it

Push this folder to a GitHub repository, then turn on Pages under Settings > Pages (branch `main`, folder `/`).
