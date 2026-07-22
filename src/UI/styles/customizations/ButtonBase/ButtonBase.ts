"use client";

import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiButtonBaseCustomization: Components<Theme>["MuiButtonBase"] = {
  styleOverrides: {
    root: ({ theme }) => ({
      fontFamily: theme.typography.fontFamily,
      fontWeight: theme.typography.fontWeightMedium,
    }),
  },
};
