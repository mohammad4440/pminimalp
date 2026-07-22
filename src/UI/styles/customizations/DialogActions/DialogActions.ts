"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiDialogActionsCustomization: Components<Theme>["MuiDialogActions"] =
  {
    styleOverrides: {
      root: memoTheme(({ theme }) => ({
        padding: `calc(3 * ${(theme.vars || theme).spacing})`,

        "&>:not(:first-of-type)": {
          marginLeft: `calc(1.5 * ${(theme.vars || theme).spacing})`,
        },
      })),
    },
  };
