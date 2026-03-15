import { cache } from "react";

const globalStore = globalThis;

if (!globalStore.__layoutFetchDemoStore) {
  globalStore.__layoutFetchDemoStore = {
    layoutCount: 0,
    pageCounts: {}
  };
}

const store = globalStore.__layoutFetchDemoStore;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const loadSharedLayoutData = async () => {
  store.layoutCount += 1;
  const payload = {
    kind: "shared-layout",
    count: store.layoutCount,
    fetchedAt: new Date().toISOString(),
    token: crypto.randomUUID()
  };

  console.log("[shared-layout] fetch", payload);
  await sleep(400);
  return payload;
};

export const getSharedLayoutData = cache(loadSharedLayoutData);

export async function getPageData(pageName) {
  store.pageCounts[pageName] = (store.pageCounts[pageName] ?? 0) + 1;
  const payload = {
    kind: "page",
    pageName,
    count: store.pageCounts[pageName],
    fetchedAt: new Date().toISOString(),
    token: crypto.randomUUID()
  };

  console.log(`[page:${pageName}] fetch`, payload);
  await sleep(250);
  return payload;
}
