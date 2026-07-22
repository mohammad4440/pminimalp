"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiListSubheaderCustomization: Components<Theme>["MuiListSubheader"] =
  {
    styleOverrides: {
      root: memoTheme(({ theme }) => ({
        backgroundColor: (theme.vars || theme).palette.common.white,
        fontWeight: theme.typography.fontWeightBold,

        ...theme.applyStyles("dark", {
          backgroundColor: (theme.vars || theme).palette.grey[800],
        }),
      })),
    },
  };
