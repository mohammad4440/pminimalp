"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiFormHelperTextCustomization: Components<Theme>["MuiFormHelperText"] =
  {
    styleOverrides: {
      root: memoTheme(({ theme }) => {
        const spacing = theme.vars.spacing;

        return {
          lineHeight: 1.5,
          display: "flex",
          alignItems: "center",
          gap: `calc(0.5 * ${spacing})`,
          margin: `calc(0.75 * ${spacing}) calc(1.5 * ${spacing}) 0px calc(1.5 * ${spacing})`,
        };
      }),
    },
  };
