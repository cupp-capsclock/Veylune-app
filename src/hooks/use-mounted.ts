"use client";
import { useEffect, useState } from "react";
export function useMounted() {
  const [m, set] = useState(false);
  useEffect(() => set(true), []);
  return m;
}
