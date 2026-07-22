"use client";

import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiMenuCustomization: Components<Theme>["MuiMenu"] = {
  styleOverrides: {
    list: {
      padding: 0,
    },
    paper: {
      overflow: "auto",
      translate: "initial",
    },
  },
};
