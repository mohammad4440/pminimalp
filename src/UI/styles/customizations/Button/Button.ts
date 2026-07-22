"use client";

import { Components } from "@mui/material/styles";
import {
  createVariantAndColorPaletteFilterWithStyles,
  memoTheme,
} from "@/UI/material/utils";
import {
  buttonClasses,
  ButtonProps,
  getButtonUtilityClass,
} from "@mui/material/Button";
import {
  buttonSizes,
  buttonColorAndVariantStyles,
  buttonDisabledVariants,
} from "./styles";
import {
  ComponentColorKey,
  ComponentColorClasses,
  ComponentVariantClasses,
  ComponentVariantKey,
  Theme,
  setComponentColorClasses,
  setComponentVariantClasses,
} from "../../theme";

setComponentColorClasses(buttonClasses, getButtonUtilityClass);
setComponentVariantClasses(buttonClasses, getButtonUtilityClass);

export const muiButtonCustomization: Components<Theme>["MuiButton"] = {
  defaultProps: {
    color: "standard",
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      const palette = (theme.vars || theme).palette;
      const spacing = (theme.vars || theme).spacing;
      const variantStyles = createVariantAndColorPaletteFilterWithStyles(
        theme,
        buttonColorAndVariantStyles,
      );

      return {
        minWidth: 64,
        borderRadius: (theme.vars || theme).shape.borderRadius,
        textTransform: "unset",
        boxShadow: "none",
        letterSpacing: 0,
        "--padding-y": "6px",
        "--padding-x": "12px",

        "&:active": { boxShadow: "none" },

        [`&.${buttonClasses.disabled}`]: {
          color: palette.action.disabled,
          backgroundColor: palette.action.disabledBackground,
          boxShadow: "none",
        },

        variants: [
          {
            props: (buttonProps: ButtonProps) =>
              Array.isArray(buttonProps.children) &&
              buttonProps.children.length > 1,
            style: {
              gap: `calc(0.75 * ${spacing})`,
            },
          },
          ...variantStyles,
          ...buttonDisabledVariants(theme, buttonClasses, "variant", true),
        ],
      };
    }),
    loadingPositionCenter: {
      color: "transparent",
    },
    loadingIndicator: ({ theme }) => {
      return {
        color: (theme.vars || theme).palette.action.disabled,
      };
    },
    sizeSmall: buttonSizes.small,
    sizeMedium: buttonSizes.medium,
    sizeLarge: buttonSizes.large,
  },
};

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides
    extends Record<ComponentVariantKey, true> {
    contained: false;
  }
  interface ButtonPropsColorOverrides extends Record<ComponentColorKey, true> {}
  interface ButtonClasses
    extends ComponentColorClasses,
      ComponentVariantClasses {}
}
