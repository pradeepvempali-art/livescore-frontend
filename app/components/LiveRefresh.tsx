"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

type Props = {
  enabled: boolean;
  interval?: number; // ms
};

export default function LiveRefresh({ enabled, interval = 5000 }: Props) {
  const router = useRouter();

  useEffect(() => {
    if (!enabled) return;

    const id = setInterval(() => {
      router.refresh(); // 🔥 re-fetch server data
    }, interval);

    return () => clearInterval(id);
  }, [enabled, interval, router]);

  return null;
}
