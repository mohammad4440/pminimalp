"use client";

import { pxToRem } from "@/UI/utils/font";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { memoTheme } from "@/UI/material/utils";

export const muiDialogTitleCustomization: Components<Theme>["MuiDialogTitle"] =
  {
    styleOverrides: {
      root: memoTheme(({ theme }) => ({
        lineHeight: 2.5,
        fontSize: pxToRem(18),
        fontWeight: theme.typography.fontWeightSemiBold,
      })),
    },
  };
