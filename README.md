# Web Programming

Coursework for my **Web Programming** course — a collection of daily exercises
and assignments covering HTML, CSS, Bootstrap, and JavaScript.

## Repository structure

```text
Web_programming/
├── README.md
├── package.json
├── package-lock.json
├── days/                      # Daily in-class exercises
│   ├── day-1/                 # HTML basics
│   ├── day-2/                 # CSS box model
│   ├── day-3/                 # Typography & text
│   ├── day-4/                 # Bootstrap containers
│   ├── day-5/                 # Bootstrap containers & grid
│   ├── day-6/                 # Bootstrap grid layout
│   └── day-7/                 # JavaScript basics
└── assignments/               # Graded work
    ├── bootstrap-clone/       # "Creative Workshop" page clone
    └── html-studio-lab/       # Interactive HTML/CSS lab
```

## Daily exercises

| Day | Topic | Entry point |
| --- | --- | --- |
| 1 | HTML basics — headings, paragraphs, lists, images | `days/day-1/index.html` |
| 2 | CSS box model — styled boxes with classes and IDs | `days/day-2/index2.html` |
| 3 | Typography & text — fonts, links, buttons | `days/day-3/index.html` |
| 4 | Bootstrap containers, responsive breakpoints, profile card | `days/day-4/index.html`, `days/day-4/index2.html`, `days/day-4/test.html` |
| 5 | Bootstrap containers and responsive grid | `days/day-5/about container/index.html`, `days/day-5/grid/index.html` |
| 6 | Bootstrap grid layout (12-column system) | `days/day-6/index.html` |
| 7 | JavaScript basics — loops, conditionals, FizzBuzz | `days/day-7/index.html` + `script.js` |

## Assignments

- **`bootstrap-clone/`** — a Bootstrap recreation of a "Creative Workshop"
  landing page and schedule (`clone.html`, `preview.html`).
- **`html-studio-lab/`** — a single-file interactive HTML/CSS tutorial with an
  editor, live preview, box-model inspector, and quiz.

## Tech used

- HTML5 and CSS3
- [Bootstrap 5](https://getbootstrap.com/) (via CDN and the npm dependency)
- Vanilla JavaScript

## Running locally

Open any `index.html` directly in a browser — most pages are self-contained and
load Bootstrap from a CDN.

The `bootstrap` npm dependency is optional; to install it:

```bash
npm install
```

> `node_modules/` is intentionally ignored via `.gitignore`.

## Author

**Yerosen Tamrat** — [@yerosen4545](https://github.com/yerosen4545)
