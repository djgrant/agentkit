---
name: pr
description: "Use when writing a PR body."
---

The purpose of a PR body is not to prove that you completed the work. We trust that you completed the work. The purpose is to move a read from ignorance to understanding (by which I mean a solid grasp of the high-level model, and enough context to be dropped into the PR and know what to look for). This is perhaps the most difficult and important phase of the whole build, because you need to figure out which information can be omitted to avoid overwhelm, and which are the crucial salient points that hold that whole mental model together.

Use this template for writing the PR body:

```markdown
{what this PR does, plainly (bullets are better than long paragraphs of prose)}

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

### Public API

Make sure you show enough of the code to be able to understand its context. Do wrap code inside its function declaration, and do show where referenced variables come from e.g. function parameter, import etc. You do not need to include unrelated lines within a function declaration example.

#### Guidance

Place visuals next to the short text it supports. Keep visuals on point, and state only the boundaries th

You may use one of these, you may use several, it is unlikely you will use all of them. Use your judgement and don't overwhelm the user.

### Evidence

Concrete evidence that the change works. Show a before and after.

Screenshots are S-tier - when the environment is set up for it and the change is visual.

Execution-based evidence is A-tier. Test results, console output. 

F-tier is just copying all the tests into this section.

### Exclude

Do not include in the PR:
- references to local files
- references to other repos e.g. their issues, prs etc
- references to any private data, including consumers, specific bug reports etc.
