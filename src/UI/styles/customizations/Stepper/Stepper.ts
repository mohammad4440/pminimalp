"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiStepperCustomization: Components<Theme>["MuiStepper"] = {
  defaultProps: {
    component: "ol",
  },
  styleOverrides: {
    root: memoTheme(() => ({
      listStyle: "none",
      margin: 0,
      padding: 0,

      variants: [
        {
          props: {
            orientation: "horizontal",
          },
          style: {
            alignItems: "flex-start",
          },
        },
      ],
    })),
  },
};
