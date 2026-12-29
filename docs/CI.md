# CI: checks and rules

How a change gets checked and reaches `main` (DECISIONS #1 to #7, and #9).

**Where checks run:** on GitHub's machines and on GitLab. When no CI can start for a pull request's head commit (DECISIONS #9), run `scripts/checks.sh --install` (and `scripts/slow-checks.sh --install`, if any) in a fresh worktree of that commit (`git worktree add <scratch folder> <commit>`), so no installed dependency or build output carries over; exit 0 counts, and the pull request says which commit and that it ran locally. Only for this repo's own branches: a pull request from someone else's fork gets no CI here, and its code must never run on your machine. GitHub not starting a job shows as a failed `checks` job with no steps; its annotation says why (`gh api repos/GuerraSa/AliExpress-Toolkit/check-runs/<id>/annotations --jq '.[].message'`). The `gh` commands need the GitHub CLI signed in as the repo's owner; in Claude Code, type them with `!` in front.

**This repo is public.** The `checks` workflow runs on GitHub's machines, and `.gitlab-ci.yml` runs the same script on GitLab (`frk4/aliexpress-toolkit`). Never connect a runner on your own machine to it, and never set the `RUNNER` variable: anyone's pull request could run code there. The runner in DECISIONS #6 is for private repos and isn't used here.

## What runs where

| What | Where | When |
|---|---|---|
| `scripts/checks.sh` (lint, typecheck, tests) | GitHub Actions, `checks.yml`, on GitHub's machines; skipped with `CHECKS_ON=gitlab` | every push, except docs-only ones |
| `scripts/checks.sh` | GitLab, once connected | every push |
| `scripts/slow-checks.sh`, if the project has one | GitHub with the rest; GitLab with `SLOW_ON=gitlab` | pushes that change code |
| GitLab's `ready` job | GitLab, if set up | every push: gives every commit a status a ruleset can require |

Usual times (fill in after the first runs, for `ci-watch` to spot a stuck step): `checks` job: _ min.

## Set up GitHub, once

1. `scripts/setup-github.sh`: applies the ruleset in `.github/rulesets/main.json` to `main` (no deletion, no force push, pull requests only, no bypass). Run it again after changing that file: it updates the ruleset in place.
2. Optional, once GitLab is set up (below): require GitLab's status by giving its name (step 5 there) as the argument, `scripts/setup-github.sh ci/gitlab/gitlab.com`. Give it on every run: a run without it takes the requirement out again. **Never require the `checks` job itself**: docs-only pushes skip it, and their pull requests would wait forever.

## GitLab

GitLab's machines run the slow checks, several jobs at once (DECISIONS #7), and `scripts/checks.sh` on every push (DECISIONS #9). Needs a GitLab plan with compute minutes.

1. **A GitHub token for GitLab.** GitHub, *Settings → Developer settings → Personal access tokens → Tokens (classic)*: scopes `repo` and `admin:repo_hook`, expiring with the GitLab plan. It reaches every repo you have: paste it only into GitLab.
2. **Connect the repo.** On gitlab.com: *New project → Run CI/CD for external repository → GitHub*, paste the token, *Connect* beside the repo. GitLab mirrors it and adds a webhook on GitHub. Then *Settings → General → Visibility*: **Private**.
3. **Settings.** *Settings → Repository → Mirroring repositories*: "Trigger pipelines for mirror updates" on. *Settings → CI/CD → General pipelines*: timeout 60 minutes or more. *Settings → Integrations → GitHub*: **Static status check names** on (off, the status's name has the branch in it, and a required check never passes).
4. **The first run:** *Build → Pipelines → Run pipeline* on `main`. Then push a branch: a pipeline starts within a few minutes (GitLab pulls a mirror at most about every 5 minutes).
5. **Its status on GitHub:** `gh api repos/GuerraSa/AliExpress-Toolkit/commits/main/status --jq '.statuses[] | [.context, .state] | @tsv'`. Note the name of GitLab's (often `ci/gitlab/gitlab.com`) for the ruleset.
6. **Switch:** `gh variable set SLOW_ON --body gitlab`. From the next push GitHub skips the slow checks, and `ci-watch` waits for GitLab's status. GitLab runs `scripts/checks.sh` from its first pipeline: once it passes there, `gh variable set CHECKS_ON --body gitlab` stops GitHub's duplicate run. First set `default: image:` in `.gitlab-ci.yml` to one with the project's tools (node:24 has no pip and no Java).
7. **Require it** (optional): add GitLab's status to the ruleset (`scripts/setup-github.sh`). Then nothing merges until GitLab passes.

A job showing **Waiting for resource** waits for the same job of an older run on its branch; past 15 minutes that one is probably stuck: cancel it from its page.

**To go back:** `gh variable delete SLOW_ON` and `gh variable delete CHECKS_ON`, and take GitLab's status out of the ruleset, or nothing can merge.
