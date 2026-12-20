"use client";

import { useSyncExternalStore } from "react";
import { formatRelative } from "@/lib/relative";

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
}

// 정적 페이지라 빌드 때 계산한 값은 굳는다. 보는 시점 기준으로 다시 계산한다.
export function RelativeTime({ iso, initial }: { iso: string; initial: string }) {
  const text = useSyncExternalStore(
    subscribe,
    () => formatRelative(iso),
    () => initial,
  );
  return <time dateTime={iso}>{text}</time>;
}
