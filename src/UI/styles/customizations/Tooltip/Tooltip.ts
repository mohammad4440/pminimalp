"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { pxToRem } from "@/UI/utils/font";

export const muiTooltipCustomization: Components<Theme>["MuiTooltip"] = {
  styleOverrides: {
    tooltip: memoTheme(({ theme }) => {
      const palette = (theme.vars || theme).palette;

      return {
        padding: "4px 8px",
        fontSize: pxToRem(11),
        fontWeight: theme.typography.fontWeightMedium,
        fontFamily: theme.typography.fontFamily,
        lineHeight: (22 / 14).toFixed(5),
        borderRadius: `calc(0.75 * ${(theme.vars || theme).shape.borderRadius})`,
        color: palette.common.white,
        backgroundColor: palette.grey[900],

        ...theme.applyStyles("dark", {
          backgroundColor: palette.grey[700],
        }),
      };
    }),
    arrow: ({ theme }) => ({
      color: (theme.vars || theme).palette.grey[900],
    }),
  },
};
