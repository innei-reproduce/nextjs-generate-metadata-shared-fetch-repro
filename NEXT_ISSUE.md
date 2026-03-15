## Link to the code that reproduces this issue

REPLACE_WITH_GITHUB_REPO_URL

## To Reproduce

1. Clone the reproduction repo.
2. Run `npm install`.
3. Run `npm run build`.
4. Run `npm run start`.
5. Open `http://localhost:3000/alpha`.
6. Check the server logs and note the latest `[shared-layout] fetch`.
7. Navigate to `/beta` using the in-app link.
8. Check the server logs again.

## Current vs. Expected behavior

Current behavior:

- The shared layout UI is preserved across sibling navigation.
- The root `generateMetadata()` still re-evaluates on navigation.
- Because `generateMetadata()` calls the same shared fetch as the preserved
  layout, the shared fetch runs again and logs a new `[shared-layout] fetch`.
- The client navigation request is an `_rsc` request and includes a `refetch`
  marker in `next-router-state-tree`.

Expected behavior:

- If a shared layout segment is preserved across sibling navigation, root
  metadata that only depends on that preserved segment could be reused instead
  of triggering the shared fetch again.
- If that reuse is intentionally not possible, the docs should state more
  explicitly that preserved layouts do not imply preserved metadata evaluation
  or preserved shared data reads.

## Provide environment information

```bash
Operating System:
Node.js Version:
npm Version:
Next.js Version: canary (replace with `next info` output when filing)
React Version: 19.x
```

## Which area(s) are affected?

- App Router
- Metadata
- Routing

## Which stage(s) are affected?

- next dev
- next start

## Additional context

- The repro intentionally uses `headers()` to keep the route dynamic.
- `getSharedLayoutData()` is wrapped with `react` `cache()`.
- This shows that the repeated shared fetch is not a duplicate call within a
  single render pass; it happens across client navigations.
- The repro is intended to be tested against `next@canary`, per the official
  bug report template guidance.
- If this is considered expected behavior, this report can be treated as an
  optimization or documentation request rather than a correctness bug.
