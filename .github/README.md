# rickeypatel.com

Source for my personal site, [rickeypatel.com](https://rickeypatel.com): research, engineering projects,
course projects, teaching, talks and my CV. It's a static site (HTML, CSS and plain JavaScript) published with
GitHub Pages from `main`.

## Layout

- `index.html`, `research.html`, `pipelines.html`, `teaching.html`, `talks.html`, `contact.html`: the main pages.
- `diagnostic-deserts.html`: the HARVEST-AI Diagnostic Deserts Explorer.
- `engineering/`: one page per research pipeline.
- `projects/`: course and earlier projects, several with in-browser demos.
- `notes/`: short write-ups.
- `site.css`, `site.js`, `lang.js`: shared styles, navigation and the language picker.
- `files/`, `img/`, `media/`, `data/`: documents, images, video and data used by the pages.
- `rickey-patel-cv.pdf`: my CV.
- `.github/workflows/author-check.yml`: checks commit authorship on every push.

To preview locally, serve the folder with any static web server, for example `python -m http.server`.
