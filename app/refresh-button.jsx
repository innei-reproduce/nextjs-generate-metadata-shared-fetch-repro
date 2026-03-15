"use client";

import { useRouter } from "next/navigation";

export function RefreshButton() {
  const router = useRouter();

  return (
    <button className="ghostButton" onClick={() => router.refresh()} type="button">
      router.refresh()
    </button>
  );
}
