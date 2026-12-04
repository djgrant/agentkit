---
name: decision
description: Use when you need to ask the user to make an executive decision
---

Provide the *minimal* context needed to make a call, then present a binary decision as a clear question, followed by (typically) two options (with your recommendation), each offering a clear rationale/consequence.

If there are multiple decisions, present one at a time (numbered).

Wait until all questions have been answered before acting on the results (unless otherwise directed, or the work is being delegated to subagents).


## Example

1. Should we keep the `raw` parameter I added to the Cloudflare `call` function

The Cloudflare transport (@notation/blueprints/cloudflare/transport) sends the body as JSON. 

I added raw, which sends a body as it is:

export interface CallRequest {
  path?: …; query?: …; header?: …;
  body?: unknown;                               // sent as JSON
  raw?: Exclude<BodyInit, ReadableStream>;      // sent as it is, in place of body
}

The parameter is only used by a test helper to test deleting a non-empty bucket:

// tests/cloudflare/r2/bucket/helpers.ts
export async function putObject(bucket: string, key: string, data: string) {
  return call(`PUT ${OBJECTS}/{key}`, {
    path: { account_id: accountId, bucket_name: bucket, key },
    header: { "Content-Type": "text/plain" },
    raw: data,
  });
}

It's not used anywhere else, and uploading an object isn't a call in any blueprint.

- A. Keep raw (recommended). The test stays simple and we can later support a blueprint call that sends a non-JSON body (such as R2Object).
- B. Remove raw. We remove code the blueprints don't need and the test just calls fetch directly instead of using putObject.
