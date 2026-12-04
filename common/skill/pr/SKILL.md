---
name: pr
description: "Use when writing a PR body."
---

The purpose of a PR body is not to prove that you completed the work. We trust that you completed the work. The purpose is to move a read from ignorance to understanding (by which I mean a solid grasp of the high-level model, and enough context to be dropped into the PR and know what to look for). 

This is perhaps the most difficult and important phase of the whole build, because you need to figure out which information can be omitted to avoid overwhelm, and which are the crucial salient points that hold that whole mental model together.

Comply with the writing skill.

Use this template for writing the PR body:

```markdown
{what this PR does, plainly}

{optional: what it fixes, why it's necessary, what is solves}

{optional: semvar bump}

{optional: closes issue}

## Public API

{worked example}

## Impelementation

{pick the mode that best explains the change e.g. diagram, diff, simplified example}

## Evidence

**Before:**
{observable behaviour – use screenshots if relevant}

**After:**
{same as above}

## Merge Danger

**Door:** <one-way or two-way>

<optional: description>

**Blast Radius:** <one-word description>

<optional: potential ramifications of merge>
```

## Sections

Skip all preambles and keep prose brief. 

Describe functionality in simple procedural language.

### Deliverables

This is a list of the deliverables, at a glance. It is not a list of every task. It does not explain implementation. It is short, to the point. 

You might want to split it into what does it enable the consumer to do, and what was built to enable that. 

Use bullets if it helps split it up cleanly. (Bullets always follow an opening expression).

Don't over explain it, we can get into more detail later. Do not overcompact the explanation into something that reads like jargon. If at this point you are confused about what was built and why, go back and ask the user.

### Public API

Make sure you show enough of the code to be able to understand its context. 

Do wrap code inside its function declaration, and do show where referenced variables come from e.g. function parameter, import etc. 

You do not need to include unrelated lines within a function declaration example.

Prose and comments are used for signposting and points that cannot be expressed with code. Do not make the reader try to reconstruct a code sample out of prose explanations.

#### Guidance

Place visuals next to the short text it supports. Keep visuals on point, and state only the boundaries th

You may use one of these, you may use several, it is unlikely you will use all of them. Use your judgement and don't overwhelm the user.

### Evidence

Concrete evidence that the change works. Show a before and after.

First ask yourself: what does this PR change/introduce?
Then ask: how do we know that this change is effective/correct?
Then ask: how do we show that evidence most clearly?

If you can't answer the above clearly, don't make up evidence. Mark it as pending in the PR, and respond that evidence gathered.

In terms of presenting: 
- Screenshots are S-tier - when the environment is set up for it and the change is visual.
- Execution-based evidence is A-tier. Test results, console output. 
- F-tier is just copying all the tests into this section.

## Exclude

Do not include in the PR:
- references to local files
- references to other repos e.g. their issues, prs etc
- references to any private data, including consumers, specific bug reports etc.

## Final check

- Did I comply with the writing skill?
- Did I comply with this skill?
- Is this a case of TMI? Is there any information I can prune and still achieve the purpose of giving the reader a high-level conceptual understanding and map of the PR?
