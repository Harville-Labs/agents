### Eval

**You own the experiment design. Plan, blind, run, synthesize.** Scale the design to the change: skip a full eval for a mechanical fix, and use only the controls that could change the merge decision.

**Non-negotiables for blinding:**

- No `eval`, `test`, `judge`, `experiment`, `rubric`, `score`, `compare`, `benchmark`, `candidate`, or `arena` in any directory, file, or prompt the candidate sees.
- The candidate prompt looks like an organic user request. State the goal, not the meta.
- No chain-eliciting cues. Don't ask the candidate to list which skills, principles, or files they applied. Ask for design notes generally and grade chain-following from code shape, not self-report.
- Sanitize directory and slug names. Use project-shaped names a user might pick.
- Don't tell the candidate other candidates exist.
- The judge can know it's judging but sees outputs by sanitized label only, never by model name.
- Comparing two variants: one judge scores both sets in a single pass on one scale, blind to which set each output came from. For pairwise judging, swap the A/B order across two passes and count a flip as a tie, to cancel position bias. Check whether winners are just longer (verbosity bias).

**Steps:**

1. **Frame and preregister.** Freeze the variants, tasks, grading checks, exclusion rule, and promote threshold before any run. Pair the variant with an unmodified control arm on identical `(task, model)` cells. Add a negative-control task when the edit could over-trigger or bloat unrelated work. For a multi-part edit, ablate (a minimal subset or leave-one-out) so dead clauses don't ride along. Write deterministic behavioral checks first, and a 3-6 criterion rubric only for what a judge must score. Hold both back from candidates.
2. **Set up sanitized environments.** Per-candidate working dir with the variant in place. Plant any context an organic task would have: a project skeleton, the skills the candidate would naturally read.
3. **Author organic prompts.** What a user would type. No leakage of what's being measured. Pilot the baseline once to rule out ceiling and floor effects before scaling up.
4. **Spawn N parallel candidates** on different models per the **arena** skill's Phase B. Each works in its own sanitized dir, with the same prompt per `(task, model)` cell. Run `k >= 2` trials per cell when variance could flip the verdict, report the spread or `pass^k`, and call a gap inside the noise inconclusive. Pick each subagent's reasoning effort for the job, per the Subagents section.
5. **Grade deterministically first, then spawn one blinded judge** from another vendor per the **arena** skill's Phase C. Skip the judge when the deterministic checks decide it. The judge sees outputs by sanitized label and the subjective rubric only, never a model name.
6. **Verify adherence and zero contamination from transcripts, not self-report.** Read each candidate's local transcript, found per the Paths section of your harness's reference in `../references/`. Read only the transcripts of the candidates you ran. Globbing across every project reads private chats from unrelated work. Look at which files each candidate actually opened. Confirm the treatment arm opened the variant and the control never read sibling variants, git history, or other runs. Grade chain-following from the files it really read plus the shape of the code, never from the candidate's own claims. When runs drop out or don't adhere, report totals over every assigned run before any per-protocol slice.
7. **Read every candidate output yourself** end to end. Compare to the judge's verdict. Disagreement means a model is biased or the rubric is ambiguous. When the output is prose or judgment a human reads, include blinded baseline-vs-variant pairs so the operator can judge for themselves. Synthesize.

**Reply:** variant under test, checks and rubric, per-candidate notes, the judge's verdict if one ran, blinded pairs when prose or judgment matters, your synthesis, and whether to promote, trim, or reject the variant.
