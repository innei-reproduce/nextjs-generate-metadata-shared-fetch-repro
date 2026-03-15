# Next.js App Router metadata re-evaluation repro

This repository demonstrates that a shared data fetch can run again during
client-side navigation when the same fetch is used by `generateMetadata()` in
the root layout, even though the shared layout UI itself is preserved between
sibling routes.

## Environment

- Next.js canary
- React 19
- App Router

## Run locally

```bash
npm install
npm run build
npm run start
```

Open `http://localhost:3000/alpha`.

## Reproduction steps

1. Open `/alpha`.
2. Check the terminal and note the latest `[shared-layout] fetch` log.
3. Navigate to `/beta` using the in-app link.
4. Check the terminal again.

## Current behavior

- The shared layout UI is preserved during sibling navigation.
- A new `[shared-layout] fetch` still appears because root
  `generateMetadata()` re-evaluates and uses the same shared fetch.
- The response for the client navigation includes an `_rsc` request with a
  `refetch` marker in `next-router-state-tree`.

## Expected behavior

- If the shared layout segment is preserved across sibling navigation, root
  metadata that only depends on that preserved segment could be reused instead
  of triggering the shared data fetch again.
- If this reuse is not possible, the current behavior should be documented more
  explicitly because "layouts are preserved" can be misread as "shared layout
  data does not rerun."

## Verification helpers

- Root metadata writes the shared fetch payload into:
  - `meta[name="demo-shared-layout-count"]`
  - `meta[name="demo-shared-layout-token"]`
  - `meta[name="demo-shared-layout-fetched-at"]`
- The root HTML element also includes:
  - `data-shared-layout-count`
  - `data-shared-layout-token`

## Notes

- `headers()` is used in the root layout and demo routes to keep the repro in a
  dynamic request path.
- `getSharedLayoutData()` is wrapped with `react` `cache()`, so the duplicate
  calls observed here happen across navigations, not within a single render
  pass.
- This repro should be tested against the current `next@canary`, matching the
  Next.js bug template guidance.
