"use client";

import { varAlpha } from "@/UI/styles/colorManipulator";
import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";

export function navRootStyles(theme: Theme): CSSInterpolation {
  const palette = (theme.vars || theme).palette;

  return {
    display: "flex",
    flex: "auto",
    flexDirection: "column",
    minHeight: "100%",
  };
}
