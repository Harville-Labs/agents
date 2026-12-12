# AGENTS.md

Guide for AI coding agents and the humans reviewing their work in this repository. The shared standards (the `AGENTS.md` of the hl agents plugin) apply too. This file adds to them and can tighten them; it departs from one only where it names the rule and why.

## What this repo is

<!-- Two or three sentences: what it does, who uses it, how it ships. Link the design docs. -->

## Commands

```sh
<install>                # install dependencies
<check>                  # everything CI runs; must pass before every commit
<test one>               # a single test or package
<dev>                    # run locally
<format>                 # apply formatting
```

## Layout

| Path | Owns | Must not |
|---|---|---|
| `src/...` | | |

## Invariants

These hold the system together. Each names the check in the check command that enforces it, or says why none can.

1. **<Rule.>** <The check that enforces it.>

## How to make common changes

**<Add a thing.>** <Exact files to touch, in order, and the test to add.>

## Conventions

<!-- Only what differs from or adds to the org standards. -->

## Things not to do

- Don't ...
