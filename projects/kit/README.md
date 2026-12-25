# Shared kit for the project apps

`kit.css` holds the colors, type sizes, spacing, controls, focus rings and the bar that every project shares. `page.css` adds the pieces the dashboard-style apps have in common. Each app adds its own `--brand` colors and its own layout.

## Where things come from

| What | Source | License |
| --- | --- | --- |
| Icons, drawn inline in each page | [Lucide](https://lucide.dev) 1.94.0 | ISC, in `LUCIDE-LICENSE.txt` |
| Instrument Sans, `instrument-sans.woff2` | [Instrument Sans](https://github.com/Instrument/instrument-sans) through Fontsource | SIL Open Font License 1.1, in `OFL.txt` |
| Food, cars, dogs, shops, beds, the bus and the other pictures | Drawn in code for these projects | Original |
| Card pictures in `img/projects` | Screenshots of the projects | Original |

No photos are used. Nothing here loads from another site, unless a visitor picks a language other than English. Then Google Translate loads.

## The guide and the language menu

Every project page has a guide at three levels, Beginner, Intermediate and Advanced, and the same language menu as the rest of the site.

- The words live in `.github/learn_content.py`. `.github/learn.py` writes them into the pages, along with the menu and the script tags. Run it again after changing the words, or after copying in a fresh build of an app, then run `.github/stamp.py`.
- `learn.js` only shows and hides the guide's text, so changing level never touches the app.
- Every guide starts folded on phones so the app comes first. `FOLD_ON_PHONES` in `.github/learn.py` lists the pages that do this (all of them for now).
- `learn.py` also puts a Home link first in each app's bar, back to the main site. On phones only the house icon shows.
- `usd.js` keeps Google Translate from rewriting dollar amounts, such as $5.99 into 5,99 €. It's on the pages listed under `USD` in `.github/learn.py`, and on the home page, the Engineering pages, the coursework write-ups and the Colab to GCP note.
- The language choice is one setting, `rp-lang`, handled by `lang.js` in the site's root. Main pages and apps load the same file.
- Put `class="notranslate" translate="no"` on anything that has to stay as typed, such as code.
- Numbers in the guides were read off the apps. If an app's data changes, check them again.
