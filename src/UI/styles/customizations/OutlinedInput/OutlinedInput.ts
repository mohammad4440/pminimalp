"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import {
  ComponentColorClasses,
  setComponentColorClasses,
  Theme,
} from "../../theme";
import {
  getOutlinedInputUtilityClass,
  outlinedInputClasses,
  OutlinedInputClassKey,
} from "@mui/material/OutlinedInput";

setComponentColorClasses(
  outlinedInputClasses,
  getOutlinedInputUtilityClass,
  true,
);

/**
 * Styles the outlined input by the component classes.
 */
export function muiOutlinedInputCustomizationByClasses(
  classes: Record<
    Extract<
      OutlinedInputClassKey,
      "focused" | "error" | "notchedOutline" | "disabled"
    >,
    string
  >,
): Components<Theme>["MuiOutlinedInput"] {
  return {
    defaultProps: {
      color: "standard",
    },
    styleOverrides: {
      root: memoTheme(({ theme }) => {
        return {
          variants: [
            {
              props: {
                color: "default",
                error: false,
              },
              style: {
                [`&.${classes.focused}:not(.${classes.error}) .${classes.notchedOutline}`]:
                  {
                    borderColor: (theme.vars || theme).palette.text.secondary,
                    ...theme.applyStyles("dark", {
                      borderColor: (theme.vars || theme).palette.grey[400],
                    }),
                  },
              },
            },
            {
              props: {
                color: "standard",
                error: false,
              },
              style: {
                [`&.${classes.focused}:not(.${classes.error}) .${classes.notchedOutline}`]:
                  {
                    borderColor: (theme.vars || theme).palette.text.primary,
                    ...theme.applyStyles("dark", {
                      borderColor: (theme.vars || theme).palette.common.white,
                    }),
                  },
              },
            },
            {
              props: {},
              // to override the above style
              style: {
                [`&.${classes.disabled} .${classes.notchedOutline}`]: {
                  borderColor: (theme.vars || theme).palette.action
                    .disabledBackground,
                },
              },
            },
          ],
        };
      }),
      notchedOutline: memoTheme(({ theme }) => ({
        borderColor: (theme.vars || theme).palette.shared.inputOutlined,
        transition: theme.transitions.create("border-color", {
          duration: theme.transitions.duration.shortest,
        }),
      })),
    },
  };
}

export const muiOutlinedInputCustomization: Components<Theme>["MuiOutlinedInput"] =
  muiOutlinedInputCustomizationByClasses(outlinedInputClasses);

declare module "@mui/material/OutlinedInput" {
  interface OutlinedInputClasses extends ComponentColorClasses<true> {}
}
