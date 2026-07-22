"use client";

import { createSimplePaletteValueFilter, memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { ComponentColorKey, Theme } from "../../theme";
import { toggleButtonGroupClasses } from "@mui/material/ToggleButtonGroup";
import { toggleButtonPadding, toggleButtonSize } from "../ToggleButton/styles";
import { componentVariantMouseHoverEffects } from "../../componentVariantStyles";

export const toggleButtonGroupCssVars = {
  padding: "var(--padding)",
  size: "var(--size)",
  gap: "var(--gap)",
};

export const muiToggleButtonGroupCustomization: Components<Theme>["MuiToggleButtonGroup"] =
  {
    defaultProps: {
      color: "standard",
    },
    styleOverrides: {
      root: memoTheme(({ theme }) => {
        const palette = (theme.vars || theme).palette;

        const padding = `calc(${toggleButtonGroupCssVars.padding} - ${toggleButtonGroupCssVars.gap})`;
        const size = `calc(${toggleButtonGroupCssVars.size} - (${toggleButtonGroupCssVars.gap} * 2 + 2))`;

        return {
          padding: "4px",
          gap: "4px",
          border: "1px solid",
          borderColor: palette.shared.paperOutlined,
          borderRadius: (theme.vars || theme).shape.borderRadius,

          [`& .${toggleButtonGroupClasses.grouped}`]: {
            border: "none",
            borderRadius: "inherit",
            padding: padding,
            minWidth: size,
            minHeight: size,

            [`&.${toggleButtonGroupClasses.disabled}`]: {
              border: "none",
            },
            [`&.${toggleButtonGroupClasses.selected}`]: {
              boxShadow: "none",
              "&:hover": {
                backgroundColor:
                  "color-mix(in srgb, currentColor calc(0.2 * 100%), transparent)",
              },
            },
          },
          "--gap": "4px",

          variants: [
            {
              props: { size: "small" },
              style: {
                "--padding": `${toggleButtonPadding.small}px`,
                "--size": `${toggleButtonSize.small}px`,
              },
            },
            {
              props: { size: "medium" },
              style: {
                "--padding": `${toggleButtonPadding.medium}px`,
                "--size": `${toggleButtonSize.medium}px`,
              },
            },
            {
              props: { size: "large" },
              style: {
                "--padding": `${toggleButtonPadding.large}px`,
                "--size": `${toggleButtonSize.large}px`,
              },
            },
            ...[
              ...Object.entries(theme.palette).filter(
                createSimplePaletteValueFilter() as () => boolean,
              ),
              ["default"],
              ["standard"],
            ].map(([color]) => ({
              props: { color },
              style: {
                [`& .${toggleButtonGroupClasses.grouped}`]:
                  componentVariantMouseHoverEffects(theme, color),
              },
            })),
          ],
        };
      }),
    },
  };

declare module "@mui/material/ToggleButtonGroup" {
  interface ToggleButtonGroupPropsColorOverrides
    extends Record<ComponentColorKey, true> {}
}
