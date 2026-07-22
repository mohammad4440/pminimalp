"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiPaperCustomization: Components<Theme>["MuiPaper"] = {
  styleOverrides: {
    elevation: memoTheme(({ theme }) => ({
      borderRadius: `calc(1.5 * ${(theme.vars || theme).shape.borderRadius})`,
    })),
    outlined: memoTheme(({ theme }) => ({
      borderColor: (theme.vars || theme).palette.shared.paperOutlined,
    })),
  },
};
