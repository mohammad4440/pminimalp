"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { paperRootBackgroundStyles } from "../Paper";

export const muiDrawerCustomization: Components<Theme>["MuiDrawer"] = {
  styleOverrides: {
    paper: memoTheme(({ theme }) => ({
      ...paperRootBackgroundStyles(theme),
      borderRadius: 0,
    })),
  },
};
