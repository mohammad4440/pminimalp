"use client";

import { CSSInterpolation } from "@/UI/styles/styled";

export function navRootHorizontalContainerStyles(): CSSInterpolation {
  return {
    position: "sticky",
    top: 0,
    left: 0,
    zIndex: 1200,
  };
}
