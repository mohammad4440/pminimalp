"use client";

import { createSimplePaletteValueFilter, memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { ComponentColorKey, Theme } from "../../theme";
import { toggleButtonClasses } from "@mui/material/ToggleButton";
import { pxToRem } from "@/UI/utils/font";
import {
  toggleButtonPadding,
  toggleButtonSize,
  toggleButtonFontSize,
  toggleButtonDisabledStyles,
  toggleButtonCssVars,
} from "./styles";
import componentVariantStyles from "../../componentVariantStyles";

export const muiToggleButtonCustomization: Components<Theme>["MuiToggleButton"] =
  {
    defaultProps: {
      color: "standard",
    },
    styleOverrides: {
      root: memoTheme(({ theme }) => {
        const palette = (theme.vars || theme).palette;

        return {
          borderRadius: (theme.vars || theme).shape.borderRadius,
          border: "1px solid",
          borderColor: `${palette.divider}`,
          textTransform: "unset",
          color: palette.grey[600],
          gap: "8px",

          padding: toggleButtonCssVars.padding,
          minWidth: toggleButtonCssVars.size,
          minHeight: toggleButtonCssVars.size,
          fontWeight: theme.typography.fontWeightBold,

          ...theme.applyStyles("dark", {
            color: palette.grey[400],
          }),

          "& svg": {
            fontSize: "1.4rem",
          },

          variants: [
            ...[
              ...Object.entries(theme.palette).filter(
                createSimplePaletteValueFilter() as () => boolean,
              ),
              ["default"],
              ["standard"],
            ].map(([color]) => ({
              props: {
                color,
              },
              style: {
                [`&.${toggleButtonClasses.selected}`]: {
                  ...componentVariantStyles(color, "outlined", {
                    useOutlinedBoxShadow: true,
                    backgroundColor: "lighter",
                    disableMouseHover: true,
                  })(theme, true),

                  "&:hover": {
                    backgroundColor:
                      "color-mix(in srgb, currentColor calc(0.15 * 100%), transparent)",
                  },
                },
              },
            })),
            {
              props: {
                disabled: true,
              },
              style: toggleButtonDisabledStyles(theme),
            },
          ],
        };
      }),
      sizeSmall: {
        fontSize: pxToRem(toggleButtonFontSize.small),
        "--padding": `${toggleButtonPadding.small}px`,
        "--size": `${toggleButtonSize.small}px`,
      },
      sizeMedium: {
        fontSize: pxToRem(toggleButtonFontSize.medium),
        "--padding": `${toggleButtonPadding.medium}px`,
        "--size": `${toggleButtonSize.medium}px`,
      },
      sizeLarge: {
        fontSize: pxToRem(toggleButtonFontSize.large),
        "--padding": `${toggleButtonPadding.large}px`,
        "--size": `${toggleButtonSize.large}px`,
      },
    },
  };

declare module "@mui/material/ToggleButton" {
  interface ToggleButtonPropsColorOverrides
    extends Record<ComponentColorKey, true> {}
}
