"use client";

import { useState } from "react";

export function useRail(length: number) {
  const [active, setActive] = useState(0);
  const safeLength = Math.max(length, 1);

  return {
    active,
    setActive: (index: number) => setActive(Math.max(0, Math.min(index, safeLength - 1))),
    next: () => setActive((index) => (index + 1) % safeLength),
    prev: () => setActive((index) => (index - 1 + safeLength) % safeLength),
  };
}

export function StaticCounter({ value }: { value: string }) {
  return <span>{value}</span>;
}
