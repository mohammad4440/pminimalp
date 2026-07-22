"use client";

import { navVars } from "@/UI/material/NavigationBar";
import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";

export function navToggleDensityButtonStyles(theme: Theme): CSSInterpolation {
  return {
    position: "absolute",
    top: 8,
    right: 0,
    zIndex: navVars.layout.zIndex,
    transform: "translate(50%, 50%)",
    padding: `calc(0.5 * ${(theme.vars || theme).spacing})`,
    border: "1px solid",
    borderColor: navVars.layout.border.color,
    backgroundColor: navVars.layout.bg,

    "& svg": {
      width: 16,
      height: 16,
    },

    [theme.breakpoints.down("lg")]: {
      display: "none",
    },
  };
}
