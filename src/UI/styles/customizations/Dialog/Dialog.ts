"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiDialogCustomization: Components<Theme>["MuiDialog"] = {
  styleOverrides: {
    paper: memoTheme(({ theme }) => {
      return {
        margin: `calc(2 * ${(theme.vars || theme).spacing})`,
        borderRadius: `calc(2 * ${(theme.vars || theme).shape.borderRadius})`,
        boxShadow: (theme.vars || theme).customShadows.dialog,
        backgroundImage: "none",

        variants: [
          {
            props: {
              fullScreen: true,
            },
            style: {
              borderRadius: 0,
            },
          },
        ],
      };
    }),
  },
};
