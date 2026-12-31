# Changelog

Notable changes to the hl stack. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow the `version` field in the plugin manifests. Versions before this file were not tagged, so each date is the day its version bump landed.

## [Unreleased]

## [0.4.0] - 2026-12-31

### Removed

- **write-adr** and the ADR template. The standards no longer use ADRs: a decision lives in the code, the check that enforces it, and its PR, and a repository departs from an org rule by naming it in its `AGENTS.md`.

### Changed

- **xfmt** formats and lints every language it supports, in place of Ruff and Biome. The standards and the Python, TypeScript, and Svelte skills say how to install it from PyPI as `xfmt-py`. The Biome config template is gone.
- AGENTS.md states the comment rule the **comment-auditor** enforces, so the two no longer disagree.

### Added

- **no-prose**: audits agent-facing docs, rules, and skills, turns enforceable claims into types, lints, and tests, and prunes what's left by blinded ablation. Ported from pstack 0.15.51, which also tightens the go skill's Eval playbook: preregistration, control and negative-control arms, ablation, deterministic checks before a judge, swapped-order pairwise judging, baseline pilots, repeat trials, and contamination audits.
- AGENTS.md: a Structure repositories for agents section, drawn from Lauren Tan's posts and talks. The AGENTS.md template and **write-agents-md** now keep invariants as a rule table that names what enforces each one, and keep the always-on file short.
- **write-paper**: turns an experiment's result into an arXiv-ready paper in the IEEE conference template. It vets the result before any prose, reviews the literature into a citation ledger (`sources.tsv`), lists the experiments the paper still needs in `suggestions.md` (missing baselines, ablations, configurations, and repeats) and stops for the user when one is blocking, makes every plot and table with a script over the run data, drafts from generated number macros, builds `paper.pdf` and renders each page for a visual check, runs a reviewer panel and a citation audit, and packages the source for arXiv. Its `citations` script resolves every DOI and arXiv id through doi.org, rejects a DOI whose title doesn't match the ledger, writes a stamped `references.bib` that `check` rejects once edited by hand or out of date, and fails on any `\cite` key the ledger lacks. Its `build` script builds with latexmk, the TeX Live Docker image, or Tectonic, and fails on undefined references, missing files, and overfull lines. Its `package` script packs only the files pdflatex needs into the arXiv tarball, strips comments, refuses hidden text, and checks that the packed copy builds on its own. The go skill routes to it through a new Writing a paper playbook.
- Support the Pi harness: a Pi package manifest in `package.json`, a session-reminder extension in `pi/extension.ts`, a `skills/go/references/pi.md` harness reference, Pi model detection in **setup-models**, `~/.pi/agent/AGENTS.md` management in `scripts/install.sh`, and Pi install and skill commands in the docs and site ([#48](https://github.com/Harville-Labs/agents/pull/48)).
- Cursor and Antigravity support. Each has a plugin manifest (`.cursor-plugin/`, `.antigravity-plugin/`) over the same `skills/` and `agents/`, a session reminder to use **go**, and a harness reference in `skills/go/references/` that maps go's generic actions to its tools, subagent fields, models, and paths. `scripts/install.sh` also copies `AGENTS.md` to `~/.gemini/AGENTS.md` for Antigravity.
- **statechart**: charts a Lean 4 proof. Given `FILE.lean THEOREM`, it elaborates the file once and writes a plain-English lemma graph (`lemmas.mmd`), a proof tree (`proof.mmd`), `report.md`, and `facts.json`. It exits 1 on `sorry`, a failing step, an open goal, native code, or a custom axiom. A `--view` module can relabel the charts but cannot hide a gap or change a trust class. It needs Lean v4.34.1 from `LEAN_SYSROOT`, the `PATH`, or a pinned, checksummed mise download (about 800 to 900 MB). Without one, it exits 2 and lists how to install Lean. Ported from pstack 0.15.49 to 0.15.50, which also tightens the skill's prose.
- **reframe**: teaches the expert words for what you're building. If your description could name more than one problem, it lists the two or three candidates and picks the likeliest. It then ranks 8 to 12 terms, each with a link it checked, borrows terms from neighboring fields, and rewrites your description with the new words. Ported from pstack 0.15.48.

### Changed

- **go**'s `forges.md` says that `glab api` without `--paginate` returns one page (20 items on most endpoints, 15 on an MR's pipelines) with no sign that more exist, and its pipeline and job recipes now pass `--paginate --output ndjson` ([#57](https://github.com/Harville-Labs/agents/issues/57)).
- **go**'s forge reference says how to find a failed GitLab child pipeline when its parent lists only an allow-failure job: list the children with `source=parent_pipeline` on the parent's ref ([#54](https://github.com/Harville-Labs/agents/pull/54)).
- **go** and **show-me-your-work**: run notes (decision logs and resume notes) live in `.hl/notes/`, so one ignore line keeps them all out of git ([#37](https://github.com/Harville-Labs/agents/issues/37)).
- The session reminder lives only in `rules/AGENTS.md`. The Claude Code hook, the Cursor hook, the OpenCode plugin, and the Pi extension print it (the last two through `lib/reminder.ts`), and Antigravity loads it as an always-on rule. The Pi extension no longer shows an "hl stack loaded" notice at every session start.
- **go**'s Pi reference points `worker.md` at the right relative path (`../../../agents/worker.md`) and says how to list Pi models.
- Skills point at the Paths and Model rows of the harness references instead of restating each harness's transcript folders and model commands.
- `reviewer` and `verifier` drop their `tools` list, which named Claude Code tools and can hang an Antigravity subagent. Both still say not to edit files.
- `scripts/check.sh` fails when plugin manifests disagree on `version`, when a subagent's frontmatter holds anything but `name` and `description`, or when a harness is missing its reference or a row in the lists that name every harness.
- Port pstack's changes from late October through November 19 (pstack 0.15.36 to 0.15.46). The go skill, its playbooks, the principle skills, and the writing skills are shorter. The shorter texts keep their rules and drop detail.
- **go**: the trigger list is shorter. Every agent go starts reads the new `skills/go/worker.md` first, which lists the rules every started agent keeps. The Orchestrate playbook is removed, and program-scale work routes to **figure-it-out**. The Babysit, Opening a PR, and Multi-phase plan playbooks are each a few short rules. Babysit and Opening a PR keep their GitLab rules and send every forge command to `references/forges.md`. Babysit drops the `background` mode, and the plan checker script is removed.
- **architect**, **how**, **why**, and **reflect** are each one short file. **why** keeps its git and PR or MR lookup commands. They no longer use reference prompts, parallel explorers, per-source investigators, or reviewer panels. **recall** starts its own investigator for each source.
- **go**: waits on a PR, job, or file through the watcher or the harness's scheduler instead of a hand-written poll loop. Anything it starts in the background gets a deadline and is stopped, with its scripts deleted, before it reports. An `until …; do sleep 20; done` loop from one session had been running for six days ([#56](https://github.com/Harville-Labs/agents/issues/56)).
- **sharpen**: the rewritten prompt asks the agent to prototype a choice an experiment can settle.

### Fixed

- **statechart**: runs on native Windows, reads TLC output with `\r\n` line ends, reports the line and column when SANY cannot parse a spec, and draws an arrow into a parent state to its border instead of through its title.
- **statechart**: its test suite no longer leaves temporary directories behind. A Node global setup points `TMPDIR`, `TEMP`, and `TMP` at one directory per run and deletes it at the end. One run used to leave about 300 `statechart-*` directories in the system temp folder ([#59](https://github.com/Harville-Labs/agents/pull/59)).
- The site serves the examples page at `/examples/`, the address that its sitemap, `llms.txt`, and field guide link to. Before, that address returned 404 ([#43](https://github.com/Harville-Labs/agents/pull/43)).

## [0.3.8] - 2026-11-19

### Changed

- **help**: run alone, `/hl:help` rereads the chat and answers for the task in progress. With nothing to go on, it gives a one-screen tour with links to the docs site. Every answer links the docs page that covers it ([#42](https://github.com/Harville-Labs/agents/pull/42)).
- The plugin manifests' `homepage` is the docs site, https://stack.harville.ai, instead of the GitHub repository ([#42](https://github.com/Harville-Labs/agents/pull/42)).

## [0.3.7] - 2026-11-19

### Changed

- **go**: the Reviewing PRs playbook posts each finding in a thread on its diff line, and a finding outside the diff as a regular comment. It no longer posts a summary comment. A PR with no findings gets nothing posted, and the playbook suggests approving it ([#41](https://github.com/Harville-Labs/agents/pull/41)).

## [0.3.6] - 2026-11-17

### Added

- The site has an examples page. It walks through real prompts step by step and shows which skills, subagents, and guardrails go applies to each one ([#34](https://github.com/Harville-Labs/agents/pull/34)).

### Changed

- **go**: "review all MRs I'm requested on" reviews the current repository's queue. It covers other repositories only when you name them or ask for every one ([#35](https://github.com/Harville-Labs/agents/pull/35)).

## [0.3.5] - 2026-11-16

### Changed

- **go**: the forges reference explains how to read the status of GitLab child and multi-project pipelines through the bridges endpoint ([#33](https://github.com/Harville-Labs/agents/pull/33)).
- **go**: the forges reference says to reply to and resolve GitLab threads with the `glab mr note` subcommands, not raw `glab api` calls ([#32](https://github.com/Harville-Labs/agents/pull/32)).

## [0.3.4] - 2026-11-12

### Added

- **ui-design**: a skill for building and polishing UI. Its method (a brief, motion and interaction rules, anti-slop rules, and a screenshot QA round through **control-ui**) runs on the repository's own design, and a default style applies when the repository has none ([#28](https://github.com/Harville-Labs/agents/pull/28)).
- **go**: a Designing UI playbook that finds the repository's style first and sketches variations through Prototype when the look is open ([#28](https://github.com/Harville-Labs/agents/pull/28)).

## [0.3.3] - 2026-11-12

### Added

- **go**: support GitLab labels and diff-anchored review threads ([#5](https://github.com/Harville-Labs/agents/pull/5)).
- **go**: a playbook that reviews the PRs waiting on you ([#12](https://github.com/Harville-Labs/agents/pull/12)).
- **go**: watch GitLab merge requests ([#14](https://github.com/Harville-Labs/agents/pull/14)).
- The README and **help** list every skill, including **self-review**, **tdd**, **statechart**, and the verification-skill maintainers ([#30](https://github.com/Harville-Labs/agents/pull/30)).
- This changelog, built from commit history ([#30](https://github.com/Harville-Labs/agents/pull/30)).

### Changed

- The docs, site, and plugin descriptions call the project the hl stack. Repository, marketplace, and plugin IDs are unchanged ([#30](https://github.com/Harville-Labs/agents/pull/30)).
- The comment auditor subagent drops its old nickname, and the **no-comments**, **unslop**, and comment-auditor descriptions say when to use them ([#30](https://github.com/Harville-Labs/agents/pull/30)).
- **go**: review writes are given as `gh` and `glab` recipes ([#22](https://github.com/Harville-Labs/agents/pull/22)), with a warning that `glab` takes `--output json`, not `--json` ([#18](https://github.com/Harville-Labs/agents/pull/18)).
- The site renders the field guide as a Svelte page in the site's style.
- Comments the **no-comments** rules don't keep are deleted from the site and the house style.

### Fixed

- **go**: run `check-plan` from the skill directory.
- **go**: assign the issue and the PR to whoever opens it ([#11](https://github.com/Harville-Labs/agents/pull/11)).
- **go**: the review queue skips PRs you authored or already reviewed ([#16](https://github.com/Harville-Labs/agents/pull/16)).
- **go**: fix `glab` recipes ([#14](https://github.com/Harville-Labs/agents/pull/14)), and run the watcher when `cli.ts` is executed directly ([#20](https://github.com/Harville-Labs/agents/pull/20)).
- Every `rg` example in the skills gives an explicit path ([#24](https://github.com/Harville-Labs/agents/pull/24)).
- Long principle names wrap in the site's quiz options.

### Removed

- **why**: the product analytics warehouse source, which had no setup behind it ([#30](https://github.com/Harville-Labs/agents/pull/30)).

## [0.3.2] - 2026-11-10

### Changed

- The OpenCode install docs explain how to set permissions for each subagent ([#2](https://github.com/Harville-Labs/agents/pull/2)).

### Fixed

- The site's OpenCode guide matches the agent rules ([#1](https://github.com/Harville-Labs/agents/pull/1)).

## [0.3.1] - 2026-11-10

### Added

- An interactive guide to the stack, published to GitHub Pages, built on SvelteKit and sivir-ui.
- The site's field guide to every skill and principle, linked to their files on GitHub, plus a sitemap and `llms.txt`.

### Changed

- Skills are invoked in OpenCode as `@<name>` mentions instead of commands.
- Agent instructions follow pstack's guidance more closely.
- **ketchup** is renamed **catchup**.
- The README credits pstack's author.

### Removed

- The **bro** skill.

### Fixed

- Node type declarations let CI typecheck the site's build-time routes.

## [0.3.0] - 2026-11-10

### Added

- The **go** router and its playbooks, the `principle-*` skills, the workflow skills, and the `*-best-practices` skills that replace the old `standards/` files.
- Rust standards.
- A rule to fix an existing problem you run into, in its own commit, when it blocks verification or your change caused it.

### Changed

- Commit guidance in AGENTS.md and the git standards.

### Removed

- Model pins on the reviewer and verifier subagents. Each person maps models with **setup-models**.
- The design standard.
- The **fix-bug** and **ship-change** skills, replaced by the **go** Bug fix and Shipping playbooks.

## [0.2.0] - 2026-10-07

### Added

- Standards for toolchains, a 500-line file limit, duplicated logic, and UI components, plus a file-length check template.

## [0.1.0] - 2026-10-01

### Added

- AGENTS.md engineering standards, the first skills and subagents, and templates for a repository's AGENTS.md, PR template, ADR, Biome config, and `.editorconfig`.
