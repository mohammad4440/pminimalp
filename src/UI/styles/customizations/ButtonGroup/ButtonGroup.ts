"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import {
  ComponentColorClasses,
  ComponentColorKey,
  ComponentVariantClasses,
  ComponentVariantKey,
  setComponentColorClasses,
  setComponentVariantClasses,
  Theme,
} from "../../theme";
import {
  buttonGroupClasses,
  ButtonGroupProps,
  getButtonGroupUtilityClass,
} from "@mui/material/ButtonGroup";
import { varAlpha } from "../../colorManipulator";

setComponentColorClasses(buttonGroupClasses, getButtonGroupUtilityClass);
setComponentVariantClasses(buttonGroupClasses, getButtonGroupUtilityClass);

const borderValue = (orientation: ButtonGroupProps["orientation"]) =>
  orientation === "horizontal" ? "borderRight" : "borderBottom";

export const muiButtonGroupCustomization: Components<Theme>["MuiButtonGroup"] =
  {
    defaultProps: {
      color: "standard",
    },
    styleOverrides: {
      root: memoTheme(({ theme }) => {
        const palette = (theme.vars || theme).palette;

        return {
          boxShadow: "none",

          variants: [
            {
              props: ({ disabled }: ButtonGroupProps) => disabled,
              style: ({ orientation }: ButtonGroupProps) => ({
                [`& .${buttonGroupClasses.firstButton},& .${buttonGroupClasses.middleButton}`]:
                  {
                    [borderValue(orientation)]: `1px solid ${varAlpha(
                      palette.grey["600Channel"],
                      0.2,
                    )}`,
                  },
              }),
            },
            {
              props: ({ variant }: ButtonGroupProps) => variant === "filled",
              style: ({ orientation, color }: ButtonGroupProps) => ({
                [`& .${buttonGroupClasses.firstButton},& .${buttonGroupClasses.middleButton}`]:
                  {
                    [borderValue(orientation)]: `1px solid ${
                      color === "default"
                        ? varAlpha(palette.grey["100Channel"], 0.3)
                        : varAlpha(palette.grey["800Channel"], 0.2)
                    }`,
                  },
              }),
            },
            {
              props: ({ variant }: ButtonGroupProps) =>
                variant === "soft" ||
                variant === "waterSoft" ||
                variant === "inverted",
              style: ({ orientation, color }: ButtonGroupProps) => ({
                [`& .${buttonGroupClasses.firstButton},& .${buttonGroupClasses.middleButton}`]:
                  {
                    [borderValue(orientation)]: `1px solid ${
                      color === "default" || color === "standard"
                        ? varAlpha(palette.grey["600Channel"], 0.2)
                        : varAlpha(palette[color as "primary"].darkChannel, 0.2)
                    }`,
                  },
              }),
            },
          ],
        };
      }),
    },
  };

declare module "@mui/material/ButtonGroup" {
  interface ButtonGroupPropsColorOverrides
    extends Record<ComponentColorKey, true> {}
  interface ButtonGroupPropsVariantOverrides
    extends Record<ComponentVariantKey, true> {
    contained: false;
  }
  interface ButtonGroupClasses
    extends ComponentColorClasses,
      ComponentVariantClasses {}
}
