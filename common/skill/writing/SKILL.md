## "Nothing", "no", "never", "either"

- Before: It runs no workflow code, has no alarm and claims nothing.
  After: It does not run workflow code, set an alarm or claim executions.
- Before: Nothing on Cloudflare needs to decide when anything runs. It only needs to store.
  After: Cloudflare does not need to decide when an execution runs. It only needs to store the records.
- Before: the repeat returns nothing
  After: A repeated claimDue returns an empty list
- Before: D1 has a REST API and needs no Worker.
  After: A local process can call D1 through its REST API, so D1 does not need a Worker.
- Before: D1's API has no transaction that spans a read and a later write
  After: D1's API cannot keep a transaction open between a read and a later write
- Before: it has no live lease
  After: its lease has ended
- Before: stops and never returns
  After: stops and does not return
- Before: Deploys of different deployments never wait for each other
  After: A deploy does not wait for a deploy of a different deployment
- Before: a reply can be lost on either
  After: a reply can be lost on a WebSocket and on an HTTP request

## Counts and ordinals

- Before: The first store is a Durable Object
  After: The store that we build now is a Durable Object
- Before: The first user is Notation.
  After: We build this for Notation.
- Before: share one state
  After: share the same state
- Before: One Worker and one Durable Object class
  After: A Worker with a Durable Object class
- Before: There is one runtime object for each deployment.
  After: Each deployment has its own runtime object.
- Before: One token protects every object
  After: The same token protects every object
- Before: holds one WebSocket
  After: keeps a WebSocket open
- Before: is one message and one reply
  After: is a message, and the object answers it with a reply
- Before: the call must not run twice
  After: the call must not run again
- Before: The first message of a connection carries a protocol version.
  After: A process sends its protocol version when it connects.
- Before: What holds when two users deploy at the same time
  After: What stays true when several users deploy at the same time
- Before: An execution has one live lease
  After: The lease of an execution has a single owner
- Before: Each claim is one transaction in one single-threaded object
  After: The object runs each claim as a transaction, and runs its requests in sequence
- Before: does not give a lease to two processes
  After: does not change who owns a lease
- Before: Two deploys of one deployment run one after another
  After: Deploys of the same deployment run in sequence
- Before: A repeated call runs once
  After: A repeated call does not run again
- Before: Notation must decide two cases itself
  After: Notation must decide these cases itself
- Before: the two exports above
  After: RuntimeObject, runtimeFetch
- Before: The first idea was a fifth destination
  After: An earlier idea was another destination
- Before: writes in one transaction
  After: writes in the same transaction
- Before: the Worker is invoked once for the connection
  After: the Worker is invoked for the connection and not for each call
- Before: bills 20 incoming messages as one request
  After: bills 20 incoming messages as a single request
- Before: because the first call holds the lease
  After: because the earlier call owns the lease
- Before: One object for each deployment.
  After: An object for each deployment.
