# Engineering standards

Rules for AI coding agents (Claude Code, OpenCode, Codex, Pi, Cursor, Antigravity, and others) and the people reviewing their work, in every repository that adopts them. Each repository also has its own `AGENTS.md` with its commands, layout, and invariants. **A repository's file adds to these rules and can tighten them. It can't loosen them** unless it names the rule it departs from and why. If you find an unnamed conflict, follow these rules and point it out.

Details for specific stacks and topics live in the `*-best-practices` skills, and reusable workflows in the other skills, all under [skills/](skills/). For any nontrivial task (a feature, a bug fix, a refactor, a PR), start with the [go](skills/go/SKILL.md) skill: this repo's adaptation of poteto's pstack router. Loading this file alone does not install the skills or subagents. Install the plugin for your agent harness as described in this repository's README.

## How to work

1. **Read before you write.** Read the repository's `AGENTS.md`, then the code you're changing and its callers. Match what's there: naming, structure, error handling, and test style. Remove needless comments even when nearby code has them.
2. **Keep the change focused.** Make the smallest change that solves the task. Fix an existing problem when it blocks verification or is directly caused by your change. Put that fix in its own commit and list it in your report. Report unrelated problems you find without widening the task to fix them.
3. **Prove it works.** Run the repository's full check command before saying you're done, and fix what it reports. If you can't run something (no database, no model server, no network), say exactly what you didn't run.
4. **Report honestly.** Say what you changed, what you ran, and what you didn't verify. A failing test is reported as failing, with its output. Never describe a change as tested when it wasn't.
5. **Keep moving; stop only at the irreversible.** Commit, branch, push your own branches, open PRs, and answer review threads without asking: those are reversible and expected. Stop and ask before force-pushing a shared branch, deploying, deleting data, or sending a message to a customer. When a repository's `AGENTS.md` lists more stop points, honor them.

## Toolchains

These are the standard, not a default. A new project uses them. An existing project that doesn't yet is migrated in its own PR, never as a side effect of another change.

- **Formatting and linting**: [xfmt](https://harville-labs.github.io/xfmt/), for every language it supports. Python projects add it with `uv add --dev xfmt-py` and run `uv run xfmt .`. Other projects use `uv tool install xfmt-py` and run `xfmt .`. The PyPI package named `xfmt` is a different tool. Run it in the pre-commit hook and in CI, [as its docs show](https://harville-labs.github.io/xfmt/ci/). No Ruff, Biome, ESLint, Prettier, or other formatter or linter for a language xfmt covers. Type checkers and Clippy stay, as checks in `xfmt.toml`.
- **Web**: TypeScript only (no hand-written `.js`), built with Vite (SvelteKit for apps), styled with Tailwind. No webpack, Create React App, or plain-CSS stylesheets and `<style>` blocks for things Tailwind can do. See the [typescript-best-practices](skills/typescript-best-practices/SKILL.md) skill.
- **Python**: uv for everything: Python versions, virtual environments, dependencies, lockfile, and running commands. Never `pip install`, `requirements.txt`, Poetry, Pipenv, or conda. See the [python-best-practices](skills/python-best-practices/SKILL.md) skill.
- **Go**: for small sandboxed services. See the [go-best-practices](skills/go-best-practices/SKILL.md) skill.
- **Rust**: native applications and libraries. See the [rust-best-practices](skills/rust-best-practices/SKILL.md) skill.

## Code

- **Files stay under 500 lines**, tests included. When a file would pass that, split it by responsibility before adding more. Generated files and lockfiles don't count. See the [code-best-practices](skills/code-best-practices/SKILL.md) skill.
- **One copy of each piece of logic.** Before writing a helper, search for an existing one. When you'd write the same logic a second time, extract it and make both places call it. Duplicated validation, formatting, and business rules drift apart and become bugs.
- **Comments almost never.** Code explains itself through names, types, and structure. A surprise in our own code is a reason to rename, extract, or reshape it, and a rule a comment would state becomes a test, type, or lint. A comment survives only where the comment-auditor keeps one: a license header, behavior forced by a dependency, platform, or protocol we can't reshape, a lint suppression for a faulty or style-only rule, a public API doc comment, or an issue or RFC link behind a constraint. Run [no-comments](skills/no-comments/SKILL.md) before review.
- **Errors are specific and actionable.** Say what was wrong and how to fix it: `DATABASE_URL must be a postgres:// URL. For local development, \`bun run db:up\` starts one.` Handle an expected error explicitly; fix the cause of unexpected errors instead of hiding them behind a catch.
- **Validate at the boundary, trust inside it.** Config files, environment variables, request bodies, protocol messages, tool inputs, and model output get parsed with a schema (Zod in TypeScript, explicit parsing in Go) where they enter. Internal code takes the typed result and doesn't re-check it.
- **Read the environment in one place.** Configuration is loaded and validated at startup (or in one config module) and passed down. Don't scatter `process.env` or `os.Getenv` through the code.
- **Use libraries; don't hand-roll.** Use a well-maintained library over a home-grown version of parsers, protocol SDKs, crypto, auth, date handling, validation, accessible UI widgets (dialogs, menus, comboboxes), or anything with a long tail of edge cases. Every runtime dependency ships to users, so justify new ones in the PR. When you deliberately hand-roll something, write down why in the repository's `AGENTS.md`. See [skills/add-dependency](skills/add-dependency/SKILL.md).
- **Small, pure cores.** Keep decisions (routing, validation, pricing, layout math) as pure functions that take data and return data. Do I/O at the edges. Pure code is what you can test exhaustively.
- **Build UIs from components.** Use the repository's chosen component library before writing your own. A piece of markup used twice is a component. Reuse the repository's components before making new ones. See the [svelte-best-practices](skills/svelte-best-practices/SKILL.md) skill.
- **No dead code, no speculative abstraction.** Don't add options, interfaces, or layers for a caller that doesn't exist yet. Delete code you replace; git remembers it.
- **Generated files are generated.** Never hand-edit lockfiles, migrations, generated schemas, or CI-written deploy pins. Change the source and rerun the generator.

Stack-specific rules: [TypeScript](skills/typescript-best-practices/SKILL.md), [Svelte and SvelteKit](skills/svelte-best-practices/SKILL.md), [Python](skills/python-best-practices/SKILL.md), [Go](skills/go-best-practices/SKILL.md), [Rust](skills/rust-best-practices/SKILL.md).

## Structure repositories for agents

Assume every contributor is an agent that sees only the files it opened, copies the nearest example, and takes the shortest path that compiles. The codebase is its memory: whatever pattern exists gets repeated. Structure each repository so the easy change is the right one.

- **Fix a recurring mistake at the highest level that works.** First remove it with architecture or data structures, then make it unwritable with types, then catch it with a lint or test whose error names the fix, and write prose last, only for judgment calls. Human review is the weakest guard. The [correct](skills/correct/SKILL.md) skill does this.
- **One way to do each thing.** Give each piece of state one owner and each task one supported path. Hide internals so a wrong import fails. Replace hand-synced lists with one source of truth. Delete old patterns an agent would copy.
- **Boundaries are checked.** Package or directory boundaries, banned imports, and banned APIs are lint or dependency-graph rules in the check command, not sentences in `AGENTS.md`.
- **One check command, run locally and in CI**, fast enough to run before every commit. Prove each new check fails on a real past mistake.
- **Agents can run the product like a user.** Each repository has a command that starts the app or CLI and a way to capture evidence (output, screenshots, recordings), so an agent can verify its own change on the real surface.
- **Always-on text stays short.** `AGENTS.md` holds what checks can't catch: commands, layout, and a rule table that pairs each invariant with what enforces it. Task-specific judgment goes in an on-demand skill, not the root file. Run [no-prose](skills/no-prose/SKILL.md) when it grows.
- **Fix root causes.** A quick fix becomes the example the next agent copies.

## Tests

- Verify every behavior change on the surface where users encounter it. For a bug with a clear, cheap local test path, write a focused test that fails before the fix and passes after. If a useful test would need broad setup or brittle mocks, use a reproducible script or other executable check and report why no new test was added. See [tdd](skills/tdd/SKILL.md).
- Unit tests never touch the network, real model APIs, or the developer's real config and data. Inject `fetch`, clients, clocks, and filesystems.
- Databases are tested against the real engine (Postgres in Docker), not mocks or SQLite stand-ins.
- Test names state the behavior: `center crop removes equal overflow from both sides`, not `test resize 2`.

More in the [testing-best-practices](skills/testing-best-practices/SKILL.md) skill.

## Security and privacy

Build local-first, private-by-default software. Hold every change to that.

- Never commit secrets, `.env` files, credentials, real usage data, or customer data. Deployment secrets live in a secret store or the infrastructure repository, never in application repositories.
- Don't log prompts, file contents, personal data, or credentials at `info` level or above.
- No third-party trackers, analytics, or ad scripts on anything we publish.
- Collect the minimum data the feature needs, say plainly what is kept and for how long, and delete it on schedule.
- Treat all external input as hostile: confine file paths, bound sizes and runtimes, and allow-list rather than deny-list.

More in the [security-best-practices](skills/security-best-practices/SKILL.md) skill.

## Git and pull requests

- Work from a GitHub or GitLab issue when one exists. Branch as `<type>/<issue>-<slug>`, for example `fix/31-ollama-timeout`.
- [Conventional Commits](https://www.conventionalcommits.org): `feat(router): add latency budget rule`. The scope is the package, app, or area. Imperative mood, no trailing period.
- One logical change per PR. Link the issue (`Closes #31`) and fill in **How it was tested** with commands you actually ran.
- Docs, changelog, and config reference change in the same PR as the behavior they describe.
- Squash-merge. The squash title becomes the changelog entry, so make it read well.
- `main` is always deployable. In repositories that deploy on every push to `main`, that's literal.

More in the [git-best-practices](skills/git-best-practices/SKILL.md) skill. The [go](skills/go/SKILL.md) skill's Opening a PR and Shipping playbooks walk through the whole loop.

## Decisions

No ADRs and no decision logs in the repository. A decision lives in the code, the check that enforces it, and the PR that made it. A rule a future contributor must follow goes in the repository's `AGENTS.md` only when no check can enforce it.

## Writing

Docs, comments, error messages, commit messages, and product copy follow the [technical-writing](skills/technical-writing/SKILL.md) skill's house style: plain words, short sentences, the specific claim instead of the general one, and no hype.

## Deployment

Services ship as container images. Application repositories own their image and their deploy manifests; the infrastructure repository owns shared resources such as namespaces, ingress, secrets, and databases. See the [deploy-best-practices](skills/deploy-best-practices/SKILL.md) skill.
