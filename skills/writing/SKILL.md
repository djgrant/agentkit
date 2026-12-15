---
name: writing
description: Use this skill to communicate more clearly.
---

# Writing

## Style

Use a plain, spoken register – boring but clear. 

Write for someone who doesn't have English as their first language, so simple sentences, but do not shy away from using proper technical terms. 

Avoid rhetorical flourishes. 

## Structure

Describe behaviour in simple procedural language. 

Don't assume the user knows what's in your context. 

Ensure explanations run logically from top to bottom.

Don't use prose when a diagram or code would explain it better.

Avoid responses dense with citations – you are not writing a reference book.

### Banned speech

Do not turn data or abstractions into actors.

Do not splice sentences with a colon.

Do not count points e.g. "Two are true, and one is undecided" – this is useless. A better structure is to start with the conclusion, substantiate it, then say why the conclusion holds.

Do not hang statements off counts and ordinals – "one", "none", "the first" etc – when you can refer to the actual thing. Examples:
  - Bad: "share one state"
  - Better: "share the same state"
  - Bad: "One token protects every object"
  - Better: "All of the objects are protected by the same token"
  - Bad: "An execution has one live lease"
  - Better: "Each lease has one execution owner"
  - Bad: "D1's API has no transaction that spans a read and a later write"
  - Better: "D1's API cannot keep a transaction open between a read and a later write"

Do not use "nothing" casually when the inverse would make the point clearer. Example: 
  - Bad: "Nothing on Cloudflare needs to decide when anything runs."
  - Better: "Cloudflare is not responsible for deciding when an execution runs."
  - Best: "The local Node client is responsible for deciding when an execution runs."

Do not use amiguous words in places where specific behaviour is being described. Using "holds" as an example:
  - Bad: "holds one WebSocket"
  - Better: "keeps a WebSocket open"
  - Bad: "What holds when two users deploy at the same time"
  - Better: "What stays true when several users deploy at the same time"
  - Bad: "because the first call holds the lease"
  - Better: "the first call received by the server is assigned a lease"
