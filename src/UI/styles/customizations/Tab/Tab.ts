"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { tabClasses, TabProps } from "@mui/material/Tab";

export const muiTabCustomization: Components<Theme>["MuiTab"] = {
  defaultProps: {
    disableRipple: true,
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      const palette = (theme.vars || theme).palette;

      return {
        lineHeight: (22 / 14).toFixed(5),
        fontWeight: theme.typography.fontWeightMedium,
        minWidth: 48,
        opacity: 1,
        padding: "9px 0",

        [`&.${tabClasses.selected}`]: {
          fontWeight: theme.typography.fontWeightSemiBold,
        },
        [`&.${tabClasses.disabled}`]: {
          opacity: palette.action.disabledOpacity,
          color: palette.text.secondary,
        },

        variants: [
          {
            props: ({ ownerState }: { ownerState: TabProps }) =>
              ownerState.label && !ownerState.icon,
            style: {
              padding: "12px 0",
            },
          },
          {
            props: ({ ownerState }: { ownerState: TabProps }) =>
              ownerState.label &&
              (ownerState.iconPosition === "start" ||
                ownerState.iconPosition === "end"),
            style: {
              minHeight: "auto",
            },
          },
        ],
      };
    }),
  },
};
