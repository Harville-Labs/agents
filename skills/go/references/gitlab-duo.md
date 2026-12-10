# go in GitLab Duo

Read this once per session before the first tool call that the **go** skill names generically. Requires Duo CLI `>= 9.10.0` for the plugin marketplace (`>= 9.15.0` for Agent Plugins), `>= 8.95.0` for `SessionStart` hooks, and `>= 8.81.0` for skills. If a field below is missing from a tool's schema, drop it and say so. Never pass a field or value the schema rejects.

## Tools

| go says | GitLab Duo |
|---|---|
| Ask the user | A plain reply. Duo CLI has no structured question tool, so give the options as a short list and end the turn. |
| Track todos | `todo_write` (`{todos: [{description, status: pending\|in_progress\|completed\|cancelled}]}`). |
| Load a skill | No skill-loading tool. Use `read_file` on `../<name>/SKILL.md` relative to `<location>` in `<available_skills>` and follow it. The user types `/hl:<name>`, such as `/hl:go`. |
| Spawn a subagent | `delegate_task` (`subagent_name`, `prompt`). See Subagents. |
| Scheduler | GitLab Duo has none in the CLI. Run `watch-pr` in the foreground when waiting on a PR or MR, or ask the user to re-prompt. |
| Open or view a PR | `run_command` or `shell_command` with the forge CLI the playbook gives (`gh` or `glab`, per `forges.md`). |

## Subagents

| go says | `delegate_task` |
|---|---|
| The `worker` subagent | Plugin-bundled `agents/` auto-registration is not supported, so use the flow's default subagent (or omit `subagent_name` if optional) and start `prompt` with "You are the worker subagent. Read `<plugin-root>/agents/worker.md` and follow it." Do the same for `comment-auditor`, `reviewer`, and `verifier`. `<plugin-root>` is the installed plugin copy under `<duoConfigDir>/plugins/harville-labs/hl/<version>/`. |
| A general-purpose subagent | `delegate_task` with the brief in `prompt`. |
| A read-only subagent | Say "do not edit files" in the brief, and check `git status` afterward. |
| Its own worktree | Not controllable from the CLI. Worktree isolation is governed by the Duo Workflow Service. Give each writer its own `git worktree add` only where the service honors it, and put its path in the brief. |
| In the background | Not controllable from the CLI. Background execution is governed by the Duo Workflow Service. |
| Resume or message a subagent | Resume is governed by the Duo Workflow Service and not controllable from the CLI. Spawn a fresh one with the earlier result in its brief. Parallel `delegate_task` execution is likewise server-governed. |
| Model | No per-agent model override. `delegate_task` inherits the session and flow model, so every size runs on that model. Write `inherit` for each size in the `## gitlab-duo` section of `~/.config/hl/models.md`. |
| Reasoning effort | No per-agent effort override. Drop it. |

## Paths

- The plugin installs under `<duoConfigDir>/plugins/harville-labs/hl/<version>/`, where `<duoConfigDir>` is `$XDG_CONFIG_HOME/gitlab/duo` or `~/.gitlab/duo` (`%APPDATA%\GitLab\duo` on Windows; newer builds also honor `$GLAB_CONFIG_DIR`). Never edit a skill there. Change it through a PR to the repository this plugin was installed from.
- Personal skills live in `~/.agents/skills/` and `~/.gitlab/duo/skills/`, project skills in `.agents/skills/` and `skills/`.
- Global instructions are `~/.gitlab/duo/AGENTS.md` (and `~/.gitlab/duo/chat-rules.md`). GitLab Duo also reads the workspace's `AGENTS.md`.
- Plugin-bundled hooks are not supported. To get the session-start reminder, merge `hooks/gitlab-duo.json` into `~/.gitlab/duo/hooks.json`.
- Live local session transcripts do not exist. Sessions live server-side in GitLab Duo Workflow. Running `/export` in an interactive session (Duo CLI `>= 9.11.0`) writes `~/.gitlab/duo/exports/duo-session-<id>-<timestamp>.json`.
