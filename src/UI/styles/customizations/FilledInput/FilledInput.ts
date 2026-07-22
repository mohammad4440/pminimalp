"use client";

import { createSimplePaletteValueFilter, memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { varAlpha } from "../../colorManipulator";
import {
  filledInputClasses,
  FilledInputClassKey,
} from "@mui/material/FilledInput";

/**
 * Styles the filled input by the component classes.
 */
export function muiFilledInputCustomizationByClasses(
  classes: Record<
    Extract<FilledInputClassKey, "disabled" | "focused" | "error">,
    string
  >,
): Components<Theme>["MuiFilledInput"] {
  return {
    defaultProps: {
      color: "standard",
      disableUnderline: true,
    },
    styleOverrides: {
      root: memoTheme(({ theme }) => {
        const resolvedTheme = theme.vars || theme;

        return {
          borderRadius: resolvedTheme.shape.borderRadius,
          backgroundColor: varAlpha(
            resolvedTheme.palette.grey["500Channel"],
            "8%",
          ),

          "&:before": {
            borderBottomColor: resolvedTheme.palette.shared.inputUnderline,
          },

          [`&.${classes.disabled}`]: {
            backgroundColor: resolvedTheme.palette.action.disabledBackground,
          },

          variants: [
            {
              props: {
                error: false,
                disabled: false,
              },
              style: {
                [`&:hover, &.${classes.focused}`]: {
                  backgroundColor: varAlpha(
                    resolvedTheme.palette.grey["500Channel"],
                    "16%",
                  ),
                },
              },
            },
            ...Object.entries(theme.palette)
              .filter(createSimplePaletteValueFilter() as () => boolean)
              .map(([color]) => ({
                props: {
                  color,
                  error: false,
                  disabled: false,
                },
                style: {
                  [`&.${classes.focused}:not(.${classes.error})`]: {
                    backgroundColor: varAlpha(
                      resolvedTheme.palette[color as "primary"].mainChannel,
                      "16%",
                    ),
                  },
                },
              })),
            {
              props: {
                error: true,
              },
              style: {
                backgroundColor: varAlpha(
                  resolvedTheme.palette.error.mainChannel,
                  `8%`,
                ),
                [`&:hover, &.${classes.focused}`]: {
                  backgroundColor: varAlpha(
                    resolvedTheme.palette.error.mainChannel,
                    "16%",
                  ),
                },
              },
            },
          ],
        };
      }),
    },
  };
}

export const muiFilledInputCustomization: Components<Theme>["MuiFilledInput"] =
  muiFilledInputCustomizationByClasses(filledInputClasses);
