"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { pxToRem } from "@/UI/utils/font";

export const muiAccordionDetailsCustomization: Components<Theme>["MuiAccordionDetails"] =
  {
    styleOverrides: {
      root: memoTheme(({ theme }) => {
        const palette = (theme.vars || theme).palette;

        return {
          paddingRight: "",
          paddingBottom: "",
          paddingLeft: "",
          paddingTop: 0,
          lineHeight: (22 / 14).toFixed(5),
          color: palette.text.secondary,
          fontSize: pxToRem(14),
          fontWeight: theme.typography.fontWeightRegular,
          fontFamily: theme.typography.fontFamily,

          ...theme.applyStyles("dark", {
            color: palette.grey[500],
          }),
        };
      }),
    },
  };
