"use client";

import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiDialogContentCustomization: Components<Theme>["MuiDialogContent"] =
  {
    styleOverrides: {
      root: {
        padding: "0 24px",
      },
    },
  };
