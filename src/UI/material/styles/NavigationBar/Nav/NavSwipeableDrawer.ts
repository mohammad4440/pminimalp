"use client";

import { navVars } from "@/UI/material/NavigationBar";
import { varAlpha } from "@/UI/styles/colorManipulator";
import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";
import { paperClasses } from "@mui/material/Paper";

export function navSwipeableDrawerStyles(theme: Theme): CSSInterpolation {
  const palette = (theme.vars || theme).palette;

  return {
    [`& .${paperClasses.root}`]: {
      position: "relative",
      width: navVars.layout.mobile.width,
      height: "100vh",
      backgroundColor: palette.background.paper,
      borderColor: navVars.layout.border.color,
      overflow: "hidden",
      boxShadow: theme.createShadow(palette.common.blackChannel).z24,
    },
  };
}
