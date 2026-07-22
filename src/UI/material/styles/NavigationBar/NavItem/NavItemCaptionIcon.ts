"use client";

import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";

export function navItemCaptionIconStyles(theme: Theme): CSSInterpolation {
  return {
    "& > svg": {
      width: 16,
      height: 16,
      color: (theme.vars || theme).palette.grey[500],
    },
  };
}
