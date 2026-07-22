"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { paperRootBackgroundStyles } from "../Paper";

export const muiPopoverCustomization: Components<Theme>["MuiPopover"] = {
  styleOverrides: {
    paper: memoTheme(({ theme }) => {
      const resolvedTheme = theme.vars || theme;
      return {
        ...paperRootBackgroundStyles(theme),
        boxShadow: resolvedTheme.customShadows.dropdown,
        padding: `calc(0.5 * ${resolvedTheme.spacing})`,
        borderRadius: "10px",
        overflow: "inherit",
        translate: "-8px 2px",
      };
    }),
  },
};
