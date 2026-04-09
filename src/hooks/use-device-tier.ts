"use client";

import { useEffect, useState } from "react";

type DeviceTier = "high" | "medium" | "low";

function getDeviceTier(): DeviceTier {
  if (typeof navigator === "undefined") {
    return "high";
  }

  const navigatorWithMemory = navigator as Navigator & { deviceMemory?: number };
  const memory =
    typeof navigatorWithMemory.deviceMemory === "number" ? navigatorWithMemory.deviceMemory : 8;
  const cores = navigator.hardwareConcurrency ?? 8;

  if (memory <= 4 || cores <= 4) {
    return "low";
  }

  if (memory <= 8 || cores <= 8) {
    return "medium";
  }

  return "high";
}

export function useDeviceTier() {
  const [tier, setTier] = useState<DeviceTier>("high");

  useEffect(() => {
    setTier(getDeviceTier());
  }, []);

  return tier;
}
