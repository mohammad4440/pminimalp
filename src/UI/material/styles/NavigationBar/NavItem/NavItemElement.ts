"use client";

import { CSSInterpolation } from "@/UI/styles/styled";

export function navItemElementStyles(): CSSInterpolation {
  return {
    display: "-webkit-box",
    WebkitLineClamp: 1,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
    flex: "1 1 auto",
    lineHeight: (22 / 14).toFixed(5),
    fontSize: "inherit",
    fontWeight: "inherit",
  };
}
