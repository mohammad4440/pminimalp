"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiLinkCustomization: Components<Theme>["MuiLink"] = {
  defaultProps: {
    color: "textPrimary",
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      return {
        fontFamily: theme.typography.fontFamily,
      };
    }),
  },
};
