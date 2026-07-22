"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { pxToRem } from "@/UI/utils/font";

export const muiListItemTextCustomization: Components<Theme>["MuiListItemText"] =
  {
    styleOverrides: {
      primary: memoTheme(({ theme }) => ({
        letterSpacing: 0,
        fontSize: pxToRem(14),
        fontWeight: theme.typography.fontWeightSemiBold,
      })),
      secondary: memoTheme(({ theme }) => ({
        color: (theme.vars || theme).palette.grey[600],
        fontWeight: theme.typography.fontWeightRegular,

        ...theme.applyStyles("dark", {
          color: (theme.vars || theme).palette.grey[500],
        }),
      })),
    },
  };
