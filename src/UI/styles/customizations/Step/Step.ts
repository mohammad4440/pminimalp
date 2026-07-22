"use client";

import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiStepCustomization: Components<Theme>["MuiStep"] = {
  defaultProps: {
    component: "li",
  },
  styleOverrides: {
    root: {
      flex: "1 1 0%",
      position: "relative",
    },
  },
};
