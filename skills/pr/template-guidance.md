# PR Template Guidance

## General

Skip all preambles and keep prose brief. 

Describe functionality in simple procedural language.

Use bullets if it helps split it up cleanly. (Bullets always follow an opening expression).

Use diagrams for anything that benefits from a visual representation, such as:
- data flows or control flow
- a before/after comparison, with each case on its own row
- a timeline with one lane per actor

## Sections

### Deliverables

This is a list of the deliverables, at a glance. It is not a list of every task. It does not explain implementation. It is short, to the point. 

It is imperative that the rationale for the change is justified. If you cannot justify the change, you must immediately abort the task as this is indicitive that the PR may be ill-conceived or that the proof is required.

You might want to split it into what does it enable the consumer to do, and what was built to enable that. 

Don't over explain it, we can get into more detail later. Conversely, do not overcompact the explanation into something that reads like jargon. If at this point you are confused about what was built and why, abort and yield.

### Public API

Make sure you show enough of the code to be able to understand its context. 

Do wrap code inside its function declaration, and do show where referenced variables come from e.g. function parameter, import etc. 

You do not need to include unrelated lines within a function declaration example.

Prose and comments are used for signposting and points that cannot be expressed with code. Do not make the reader try to reconstruct a code sample out of prose explanations.

Where you are showing an example of a nested data structure, ensure that you include the parent fields so that the reviewer can located the snippets position.

### Evidence

Concrete evidence that the change works.

Ask yourself: 
1. What functionality does this PR change/introduce?
2. How do we prove that it works? And how do you measure that?
3. What result would demonstrate the functionality is broken?
4. How do we present the results clearly?

Now, if you can't answer the above in a straight foward way, don't make up evidence. Just mark the section as pending, and escalate that there are issues with evidence.

Good examples of evidence:
- Screenshots when the environment is set up for it and the change is visual.
- Hypothesis, experiement, results.
- Execution-based results.

## Exclude

Do not include in the PR:
- references to local files
- references to other repos e.g. their issues, prs etc
- references to any private data, including consumers, specific bug reports etc.
