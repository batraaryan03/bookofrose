"use client";

import { useEffect } from "react";
import Clarity from "@microsoft/clarity";

export default function ClarityAnalytics() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production") {
      const projectId = "x7apnwbxit";
      Clarity.init(projectId);
    }
  }, []);

  return null;
}