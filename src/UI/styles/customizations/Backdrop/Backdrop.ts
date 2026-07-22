"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { varAlpha } from "../../colorManipulator";

export const muiBackdropCustomization: Components<Theme>["MuiBackdrop"] = {
  styleOverrides: {
    root: memoTheme(({ theme }) => ({
      variants: [
        {
          props: {
            invisible: false,
          },
          style: {
            backgroundColor: varAlpha(
              (theme.vars || theme).palette.grey["800Channel"],
              "48%",
            ),
          },
        },
      ],
    })),
  },
};
