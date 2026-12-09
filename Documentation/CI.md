### Continuous integration in detail

One workflow in `.github/workflows/pages.yml` checks every pull request and deploys `main` to GitHub Pages.

| Workflow | File | Automatic triggers | Manual trigger | Runner time | Storage per run |
| --- | --- | --- | --- | --- | --- |
| `Pages` | `pages.yml` | Every pull request, push to `main`, and twice a day at `06:17` and `18:17 UTC` | `workflow_dispatch` | Build about 20 s, Deploy only on `main`; 0 billed min (public repository) | 63 MB npm cache, plus a 2.2 MB Pages artifact on `main` (1 day) |

### Jobs

1. `Build` installs the locked packages, runs `npm run lint:content`, then `npm run build`, which downloads the latest checklist and DreamsTemplate releases, renders both languages and fails on any broken internal link. Outside pull requests it uploads `dist/` as the Pages artifact, kept for 1 day.
2. `Deploy` publishes that artifact to the `github-pages` environment. It runs only on `main`, so a pull request shows it as skipped.

### Why twice a day

The checklists and DreamsTemplate guides come from other repositories. The scheduled runs pick up their new releases within 12 hours without a commit here. Start the workflow by hand to publish a release at once.

### Concurrency and storage

1. A new push to a pull request cancels its older run. Runs on `main` queue instead, so a deployment always finishes.
2. The npm cache of `actions/setup-node` is the only cache. GitHub removes caches unused for 7 days.
