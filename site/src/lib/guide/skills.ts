import type { GuideSection } from './types.ts';

export const skills: GuideSection[] = [
  {
    id: 'think',
    title: 'think and design',
    sub: 'understanding before changing, and comparing options before committing.',
    entries: [
      {
        title: [['how', 'skills/how/SKILL.md']],
        mono: true,
        one: 'explains how code works.',
        say: 'how sends readers through the code and comes back with a map.',
        body: [
          {
            label: 'steps',
            ol: [
              'one read-only subagent explores and explains in one pass',
              'present its explanation',
            ],
          },
          {
            label: 'use for',
            p: 'walkthroughs, "where should this live", grounding before a change.',
          },
        ],
      },
      {
        title: [['why', 'skills/why/SKILL.md']],
        mono: true,
        one: 'explains why code is the way it is.',
        say: 'why is archaeology: it digs through history and context to recover the reason behind a line.',
        body: [
          {
            p: 'answers from the commits and PR discussions behind the code, and other sources when that trail is thin. cites what the authors wrote, marks inferences, and says what the record does not answer.',
          },
        ],
      },
      {
        title: [['architect', 'skills/architect/SKILL.md']],
        mono: true,
        one: 'designs before code crosses a function boundary.',
        say: 'architect sketches the types and seams first, so the code fills in a shape someone already checked.',
        body: [
          {
            p: 'traces every system the change touches, sketches two shapes, and picks the one with one owner per piece of state, one way to do each task, and the least for callers to know. redesigns when workarounds repeat. a large or contested design runs arena instead.',
          },
        ],
      },
      {
        title: [['arena', 'skills/arena/SKILL.md']],
        mono: true,
        one: 'a bakeoff between competing implementations.',
        say: 'arena has several models build the same thing, judges them, and merges the winner with the best ideas from the rest.',
        body: [
          {
            ol: [
              'frame the artifact and a 3–6 item rubric only the picker sees',
              'one runner per panel entry, each in its own worktree',
              'cross-judge, pick a base',
              'graft the best parts of the losers',
              'verify',
            ],
          },
        ],
      },
      {
        title: [['swarm', 'skills/swarm/SKILL.md']],
        mono: true,
        one: 'parallel fan-out for coverage or races.',
        say: 'swarm splits a big job across many cheap workers and stitches the results.',
        body: [
          {
            ol: [
              'frame a done predicate and a shape: slices, a race, or mixed',
              'workers on small, each with its own output and exact SHAs',
              'fan out, aggregate, report',
            ],
          },
        ],
      },
      {
        title: [['interrogate', 'skills/interrogate/SKILL.md']],
        mono: true,
        one: 'adversaries try to break a change.',
        say: 'interrogate is a red team where a finding only counts if it reproduces.',
        body: [
          {
            p: 'multiple models attack it. only findings proven by an actual run survive.',
          },
          {
            label: 'output',
            p: 'intent, findings (command, output, how it breaks, who found it), dropped counts.',
          },
        ],
      },
      {
        title: [['figure-it-out', 'skills/figure-it-out/SKILL.md']],
        mono: true,
        one: 'builds a playbook when none fits.',
        say: 'the fallback for odd tasks: invent a method, then run it scientifically.',
        body: [
          {
            ol: [
              'frame',
              'design the workflow, rigor scaled to the task',
              'run a hypothesis loop',
              'keep an audit trail',
              'verify and hand back',
            ],
          },
        ],
      },
      {
        title: [['sharpen', 'skills/sharpen/SKILL.md']],
        mono: true,
        one: 'makes a task deeper, not bigger.',
        say: 'sharpen upgrades a vague ask into what an expert would actually do.',
        body: [
          {
            p: 'asks four questions, then rewrites the prompt:',
          },
          {
            ol: [
              "what would a top pro do that I'm not asking for?",
              'what is the rawest material?',
              'which methods and tools?',
              'what external check proves it right?',
            ],
          },
        ],
      },
      {
        title: [['reframe', 'skills/reframe/SKILL.md']],
        mono: true,
        one: 'teaches the expert words for what you are building.',
        say: 'reframe gives you the vocabulary to ask an agent for the thing you could only describe.',
        body: [
          {
            p: 'if the description could mean more than one problem, it lists the two or three candidates and picks the likeliest. then:',
          },
          {
            ol: [
              '8 to 12 terms, ranked by how much each changes what gets built, each with a checked link',
              'terms borrowed from 2 or 3 neighboring fields, and where each analogy breaks',
              'what you did not mention but should care about',
              'your description rewritten with the new words',
            ],
          },
        ],
      },
      {
        title: [['statechart', 'skills/statechart/SKILL.md']],
        mono: true,
        one: "draws a system's states, or how a Lean 4 proof works.",
        say: 'a checked state machine you can also look at.',
        body: [
          {
            p: 'writes a TLA+ spec plus a view module and renders it as mermaid.',
          },
          {
            p: 'charts a Lean 4 theorem as a lemma graph and a proof tree in plain words, and flags unproven gaps, failing steps, native code, and custom axioms. It uses Lean v4.34.1 from LEAN_SYSROOT, the PATH, or a mise download.',
          },
        ],
      },
      {
        title: [['blast-radius', 'skills/blast-radius/SKILL.md']],
        mono: true,
        one: 'what could this change break?',
        say: "impact analysis that admits what it can't see.",
        body: [
          {
            p: 'ranks callers on a certainty ladder, names "the one fact" the safety depends on, and looks where grep stops (reflection, config, other repos).',
          },
        ],
      },
    ],
  },
  {
    id: 'quality',
    title: 'code quality and review',
    entries: [
      {
        title: [['tdd', 'skills/tdd/SKILL.md']],
        mono: true,
        one: 'test-driven development.',
        say: 'red, green, and no cheating the test.',
        body: [
          {
            p: 'use a failing test when there is a cheap local path; otherwise use an executable regression check. never weaken an assertion to pass.',
          },
        ],
      },
      {
        title: [['deslop', 'skills/deslop/SKILL.md']],
        mono: true,
        one: 'cleans the diff so it reads hand-written.',
        say: 'deslop removes the tells of AI-written code before commit.',
        body: [
          {
            label: 'targets',
            p: 'defensive noise, swallowed errors, escape-hatch types, speculative abstraction, duplication, narrating comments, leftovers, off-style code, over-logging, test slop.',
          },
          {
            label: 'rule',
            p: 'touches only the diff.',
          },
        ],
      },
      {
        title: [['no-comments', 'skills/no-comments/SKILL.md']],
        mono: true,
        one: 'audits comments before review.',
        say: 'comments that narrate die; comments that guard become code.',
        body: [
          {
            p: 'spawns comment-auditor, vets its report, removes MUST KILL comments. a comment stating a constraint becomes a type, check, test, or lint.',
          },
        ],
      },
      {
        title: [['self-review', 'skills/self-review/SKILL.md']],
        mono: true,
        one: 'reviews your own diff before you say done.',
        say: 'the agent reviews itself honestly before a human has to.',
        body: [
          {
            p: "runs the diff through checklists, reruns the check command, lists what's unverified.",
          },
        ],
      },
      {
        title: [['correct', 'skills/correct/SKILL.md']],
        mono: true,
        one: 'fixes classes of mistakes, not instances.',
        say: 'if it happened twice, make it impossible.',
        body: [
          {
            p: 'finds mistakes that happened at least twice and fixes each at the highest level: architecture, then types or lint, then tests, then docs. keeps a rule table.',
          },
        ],
      },
      {
        title: [['no-prose', 'skills/no-prose/SKILL.md']],
        mono: true,
        one: 'cuts agent docs down to what earns its place.',
        say: 'a rule a check can enforce is a check, not a paragraph.',
        body: [
          {
            p: 'inventories AGENTS.md, rules, and skills; turns enforceable claims into types, lints, and tests; deletes the rest unless a blinded ablation shows it helps.',
          },
        ],
      },
      {
        title: [['benchmark-checklist', 'skills/benchmark-checklist/SKILL.md']],
        mono: true,
        one: 'vets a number before you trust it.',
        say: 'no speedup claim survives without controls.',
        body: [
          {
            p: 'seven questions, starting with "why not double?". at least five alternating runs.',
          },
        ],
      },
    ],
  },
  {
    id: 'writing',
    title: 'writing',
    entries: [
      {
        title: [['unslop', 'skills/unslop/SKILL.md']],
        mono: true,
        one: 'prose rules for anything a person reads.',
        say: 'deslop for words.',
        body: [
          {
            p: 'a numbered list of rules against filler, hype, hedging, stock phrases, and rhythm tics. go applies it to every reply.',
          },
        ],
      },
      {
        title: [['technical-writing', 'skills/technical-writing/SKILL.md']],
        mono: true,
        one: 'the house style for docs, PRs, and commits.',
        say: 'plain, specific, translatable writing with one job per page.',
        body: [
          {
            label: 'layers',
            ul: [
              'three top rules: cut dead words, use short words, break a rule if it makes the sentence worse',
              'diátaxis picks the mode: tutorial, how-to, reference, explanation. never mix',
              'google style: "you", present tense, active voice, condition first',
              'simplified technical english: one instruction per sentence, about 20 words',
              'global english: no idioms, slashes, or latin',
            ],
          },
        ],
      },
      {
        title: [['update-docs', 'skills/update-docs/SKILL.md']],
        mono: true,
        one: 'finds every doc a change touches.',
        say: 'docs ship in the same PR, found by search, not memory.',
        body: [
          {
            p: 'searches for every mention, then a table maps change type to doc: config key, env var, CLI flag, protocol, route, invariant, changelog. checks links, commands, and examples.',
          },
        ],
      },
        ],
      },
      {
        title: [['write-agents-md', 'skills/write-agents-md/SKILL.md']],
        mono: true,
        one: "writes a repo's AGENTS.md.",
        say: 'an onboarding doc for agents, checked against reality.',
        body: [
          {
            p: 'research the repo, then: what it is, commands (run them), layout, invariants, common changes, conventions, things not to do. under about 250 lines. wires CLAUDE.md with `@AGENTS.md`.',
          },
        ],
      },
      {
        title: [['write-paper', 'skills/write-paper/SKILL.md']],
        mono: true,
        one: 'turns a result into an arXiv-ready IEEE paper, delivered as a PDF.',
        say: 'every number and figure traces to a run, every citation to a source someone read.',
        body: [
          {
            ol: [
              'vet the result. stop if it does not hold',
              'literature review into a citation ledger. a script resolves each DOI and rejects a title that does not match',
              'list the experiments the paper still needs: missing baselines, ablations, configs, repeats. a blocking one stops the run and goes back to the user',
              'outline, then make every plot and table with a script over the run data, and diagrams in TikZ',
              'draft from generated number macros. a build script makes paper.pdf, fails on broken references, and renders each page for a visual check',
              'reviewer panel on the panel models, plus an audit of every citation',
              'package the source for arXiv. the human authors submit',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'context',
    title: 'context and memory',
    entries: [
      {
        title: [['recall', 'skills/recall/SKILL.md']],
        mono: true,
        one: 'rebuilds context from recent chats.',
        body: [
          {
            p: 'capsule, threads with status tags, problems, next move.',
          },
        ],
      },
      {
        title: [['catchup', 'skills/catchup/SKILL.md']],
        mono: true,
        one: 'read-only "what did I miss".',
        body: [
          {
            p: 'what happened in under 100 words, about 30 words per action item, pictures where they help.',
          },
        ],
      },
      {
        title: [['catchup-video', 'skills/catchup-video/SKILL.md']],
        mono: true,
        one: 'catchup as a short video.',
        body: [
          {
            p: 'a subtitled mp4 slideshow of at most 10 slides.',
          },
        ],
      },
      {
        title: [['reflect', 'skills/reflect/SKILL.md']],
        mono: true,
        one: 'learns from a session.',
        body: [
          {
            p: 'reads the transcript itself, keeps lessons that will still hold, routes each to a skill the session used, and waits for approval. never edits the plugin cache.',
          },
        ],
      },
      {
        title: [['show-me-your-work', 'skills/show-me-your-work/SKILL.md']],
        mono: true,
        one: 'a decision log for unattended work.',
        say: 'receipts for every call the agent made while you were away.',
        body: [
          {
            p: 'appends TSV rows with a script, audits them against the transcript, ends with a reviewed-by line.',
          },
        ],
      },
      {
        title: [['teach', 'skills/teach/SKILL.md']],
        mono: true,
        one: 'how plus why, for a learner.',
        body: [
          {
            p: 'plain definition first, conversational.',
          },
        ],
      },
      {
        title: [['in-your-own-words', 'skills/in-your-own-words/SKILL.md']],
        mono: true,
        one: 'restates your goal.',
        body: [
          {
            p: 'catches misunderstanding before work starts.',
          },
        ],
      },
      {
        title: [['help', 'skills/help/SKILL.md']],
        mono: true,
        one: 'which skill do I want?',
        body: [
          {
            p: 'a picker table plus the close calls between similar skills. it answers what this site covers and links the page. run alone, it reads the chat for what you need next, or gives a short tour.',
          },
        ],
      },
      {
        title: [['automate-me', 'skills/automate-me/SKILL.md']],
        mono: true,
        one: 'builds your personal mode.',
        body: [
          {
            p: 'reads your transcripts and writes a `<handle>-mode` skill of how you work.',
          },
        ],
      },
      {
        title: [['setup-models', 'skills/setup-models/SKILL.md']],
        mono: true,
        one: 'maps sizes to real models.',
        body: [
          {
            ol: [
              "list models the harness offers (never write one you haven't seen)",
              'load the current file',
              'ask for a budget',
              'propose a model per size',
              'write `~/.config/hl/models.md`',
              'confirm; applies to new sessions',
              'offer verification skills',
            ],
          },
        ],
      },
    ],
  },
];
