# Web Programming

Coursework for my Web Programming course, organized by day and assignment.

## Structure

```text
.
├── days/          # Daily exercises, one folder per day (day-1, day-2, ...)
└── assignments/   # Graded assignments, one folder per assignment
```

Each folder is self-contained and has its own `index.html` and assets.

To add new work:

- New daily exercise → `days/day-N/`
- New assignment → `assignments/<name>/`

## Running

Open the `index.html` in the relevant folder in a browser. Some pages load
Bootstrap from a CDN, so no setup is needed. To use the local npm dependency,
run:

```bash
npm install
```

## Notes

- `node_modules/` is ignored via `.gitignore`.

## Author

**Yerosen Tamrat** — [@yerosen4545](https://github.com/yerosen4545)
