"use client";

import { CSSInterpolation } from "@/UI/styles/styled";

export function navItemRootStyles(): CSSInterpolation {
  return {
    position: "relative",
    display: "inline-block",

    [`&[data-disabled="true"], &[data-loading="true"]`]: {
      cursor: "not-allowed",
    },
  };
}
