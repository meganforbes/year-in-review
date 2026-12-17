# Year in Review

A scrollable "Year in Review" page that celebrates the open source activity of projects on campus. It pulls public GitHub metrics (commits, committers, stars, watchers, forks, merged pull requests and contributor locations) and turns them into an animated page for each project.

## Where this comes from

This repository is adapted from [DSACMS/year-in-review](https://github.com/DSACMS/year-in-review), created by the Open Source Program Office at the Centers for Medicare & Medicaid Services. For the latest version of the original code, please go directly to [their repository](https://github.com/DSACMS/year-in-review).

The changes here add per-project reports: each project can be a single repository, a whole GitHub organization, or a mix of both, and each gets its own page.

## Repository structure

```
.
├── projects/            one folder per project, each with a project.json
├── scripts/
│   ├── generate_metrics.py
│   └── github_metrics.py
├── metrics_data/data/   generated data, one folder per project
├── src/                 the Eleventy site
└── tests/
```

## Adding a project

Each project gets its own folder under `projects/` with a `project.json`. A source is either a whole GitHub organization or a single repository, and a project can mix both:

```json
{
  "display_name": "dominoSignal",
  "eyebrow": "Fertig Lab",
  "description": "dominoSignal Year in Review",
  "exclude_bots": true,
  "show_locations": true,
  "sources": [
    { "repo": "FertigLab/dominoSignal" },
    { "org": "SomeLab", "exclude": ["old-repo"] }
  ]
}
```

- `exclude` leaves out repositories from an organization. Only public repositories are counted.
- `exclude_bots` (on by default) leaves out commits and committers from bot accounts such as `dependabot[bot]`.
- `show_locations` shows contributors' self-reported GitHub profile locations. Set it to `false` to hide them.

## Generating data

Install the Python dependencies and set a GitHub token (a fine-grained token with read-only access to public repositories is enough):

```
pip install -r requirements.txt
export GH_TOKEN=<your_token>          # PowerShell: $env:GH_TOKEN = "<your_token>"
python3 scripts/generate_metrics.py --project dominosignal 2026-01-01 2026-12-09
```

Dates use `YYYY-MM-DD`. The end date is optional and defaults to today. The output goes to `metrics_data/data/<project>/`. Large organizations can take an hour or more; the script waits automatically when it nears GitHub's rate limit.

## Building the site

```
npm install
npm run dev
```

Eleventy builds a page for each project that has data at `/<project>/`, using that project's newest data file (or `data_file` in its config). The main page (`/`) shows the project named by `home` in `src/_data/site.json` (currently `jh-ospo`).

Pushing to `main` deploys the site to GitHub Pages through `.github/workflows/deploy.yml`.

## Tests

```
python -m unittest discover -s tests -v
```

## License

The original project is in the public domain under the [CC0 1.0 Universal public domain dedication](https://creativecommons.org/publicdomain/zero/1.0/), as described in [LICENSE](LICENSE).
