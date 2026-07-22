"use client";

import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";

export function navMainContainerStyles(theme: Theme): CSSInterpolation {
  const spacing = (theme.vars || theme).spacing;

  return {
    position: "relative",
    display: "flex",
    flex: "1 1 auto",
    flexDirection: "column",
    paddingLeft: `calc(2 * ${spacing})`,
    paddingRight: `calc(2 * ${spacing})`,
    paddingTop: spacing,
    paddingBottom: `calc(8 * ${spacing})`,

    [theme.breakpoints.up("sm")]: {
      paddingLeft: `calc(3 * ${spacing})`,
      paddingRight: `calc(3 * ${spacing})`,
    },

    [theme.breakpoints.up("lg")]: {
      paddingLeft: `calc(5 * ${spacing})`,
      paddingRight: `calc(5 * ${spacing})`,
    },
  };
}
