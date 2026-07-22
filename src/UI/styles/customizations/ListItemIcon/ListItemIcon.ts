"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiListItemIconCustomization: Components<Theme>["MuiListItemIcon"] =
  {
    styleOverrides: {
      root: memoTheme(({ theme }) => ({
        minWidth: "auto",
        color: "inherit",
        marginRight: `calc(2 * ${(theme.vars || theme).spacing})`,
      })),
    },
  };
