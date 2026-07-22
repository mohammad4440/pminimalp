"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiInputCustomization: Components<Theme>["MuiInput"] = {
  defaultProps: {
    color: "standard",
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      const palette = (theme.vars || theme).palette;

      return {
        "&:before": {
          borderBottomColor: palette.shared.inputUnderline,
        },

        variants: [
          {
            props: { color: "default", disableUnderline: false },
            style: {
              "&:after": {
                borderBottom: `2px solid ${palette.text.secondary}`,
              },
            },
          },
          {
            props: { color: "standard", disableUnderline: false },
            style: {
              "&:after": {
                borderBottom: `2px solid ${palette.text.primary}`,
              },
            },
          },
        ],
      };
    }),
  },
};
