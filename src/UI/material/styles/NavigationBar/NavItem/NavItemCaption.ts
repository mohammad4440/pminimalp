"use client";

import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";
import { pxToRem } from "@/UI/utils/font";

export function navItemCaptionStyles(theme: Theme): CSSInterpolation {
  const palette = (theme.vars || theme).palette;

  return {
    display: "-webkit-box",
    WebkitLineClamp: 1,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
    lineHeight: 1.5,
    fontWeight: 400,
    fontSize: pxToRem(12),
    color: palette.grey[500],

    ...theme.applyStyles("dark", {
      color: palette.grey[600],
    }),
  };
}
