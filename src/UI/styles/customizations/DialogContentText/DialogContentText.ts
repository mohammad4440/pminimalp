"use client";

import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiDialogContentTextCustomization: Components<Theme>["MuiDialogContentText"] =
  {
    styleOverrides: {
      root: {
        letterSpacing: "initial",
      },
    },
  };
