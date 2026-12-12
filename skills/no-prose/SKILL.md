---
name: no-prose
description: "Audit agent-facing prose (AGENTS.md, CLAUDE.md, rules, skills, architecture docs), replace enforceable rules with code, types, lints, and tests, and prune what's left by blinded ablation. Use for /no-prose, or when a repository's agent docs have grown."
disable-model-invocation: true
---

# No prose

Every line an agent reads always costs context and can be wrong. Keep only what a check cannot enforce and what measurably helps.

Scope is the repository root unless the caller names files or directories.

## 1. Inventory and classify

List every agent-facing file in scope: `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/**`, skills, and architecture or spec docs. For a multi-file audit, record each file's size in bytes and the total, before and after. Classify each claim, not each file, as one of:

- restates code, types, scripts, or a rule an existing check enforces
- mechanically enforceable
- an irreducible judgment call

## 2. Enforce first, then delete

Apply the **principle-encode-lessons-in-structure** skill before you ablate anything.

1. Delete claims that restate code, types, scripts, or what a linter or compiler already checks.
2. Turn every other enforceable claim into a type, a typed API, a lint whose message names the fix, or a test. Watch each new check fail on a real violation, then delete the prose it replaces. Never keep the prose beside the check.
3. Keep operational, security, and risk rules until code that enforces them exists and passes. Never delete one on the strength of a sketch for code you didn't read or change.
4. Shrink always-on files (`AGENTS.md`, `CLAUDE.md`) to the survivors no check can catch. Task-specific judgment goes in an on-demand skill or a path-scoped rule, not in an always-on file.

If nothing survives, or one short file keeps only unencodable guardrails, stop and reply briefly. If the caller asked only for an audit across several files, end with a one-line pointer to step 3 for the survivors.

## 3. Ablate the surviving prose

Follow the go skill's Eval playbook (`../go/playbooks/eval.md`) for blinding and grading.

1. Pick one or two real tasks from the repository, each with an objective rubric and automated probe tests.
2. Preregister the prune rule before any run. For example: drop the larger text set unless its median beats the smaller one by 2 points with no probe regressions.
3. Run 3 fresh, isolated replicates per condition, on clean commits that differ only in the text under test:
   - **A**: the full current instructions and skills.
   - **B**: domain instructions only.
   - **C**: a minimal root file only, with no skills or extra docs.
4. Audit every raw transcript. Separate files the agent opened from files only sitting in its prompt, and flag any read of git history, sibling branches, or other runs.
5. Grade blinded diffs and built artifacts only, with branch names, commit SHAs, and agent notes stripped. Score with the probe tests plus a judge from another vendor, swapping the order for pairwise comparisons.

## 4. Report, prune, and encode

1. Report a scorecard for A, B, and C: medians, spread across replicates, probe pass rates, and sizes before and after.
2. List every doc and skill no run opened, every leak or blinding defect, and every case where extra text helped or hurt.
3. Delete every doc, rule, or skill that misses the preregistered rule. Don't argue for one that missed.
4. Turn every failure that recurred across replicates into a test, type, or lint, not more prose.
