"use client";

import {
  createVariantAndColorPaletteFilterWithStyles,
  memoTheme,
  OverridableStringUnion,
} from "@/UI/material/utils";
import { Components } from "../../components";
import { ComponentColorKey, ComponentVariantKey, Theme } from "../../theme";
import { fabColorAndVariantStyles, fabVariantAndSizeStyles } from "./styles";
import { fabClasses } from "@mui/material/Fab";
import { buttonDisabledVariants } from "../Button";

const fabVariants = ["circular", "extended"] as const;
const fabSizes = ["small", "medium", "large"] as const;

export const muiFabCustomization: Components<Theme>["MuiFab"] = {
  defaultProps: { color: "standard", "data-variant": "filled" },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      const palette = (theme.vars || theme).palette;
      const variantStyles = createVariantAndColorPaletteFilterWithStyles(
        theme,
        fabColorAndVariantStyles,
        { variantPropName: "data-variant" },
      );

      return {
        textTransform: "unset",
        boxShadow: "none",
        letterSpacing: 0,
        "&:hover": { boxShadow: "none" },
        "&:active": { boxShadow: "none" },

        [`&.${fabClasses.disabled}`]: {
          color: palette.action.disabled,
          backgroundColor: palette.action.disabledBackground,
          boxShadow: "none",
        },

        variants: [
          ...fabVariants.flatMap((variant) => {
            return fabSizes.map((size) => ({
              props: {
                variant,
                size,
              },
              style: fabVariantAndSizeStyles(variant, size),
            }));
          }),
          ...variantStyles,
          ...buttonDisabledVariants(theme, fabClasses, "data-variant", true),
        ],
      };
    }),
  },
};

export interface FabPropsVariantStyleOverrides {}

declare module "@mui/material/Fab" {
  interface FabPropsColorOverrides extends Record<ComponentColorKey, true> {}
  interface FabOwnProps {
    /**
     * The variant style to use.
     * @default 'filled'
     */
    "data-variant"?: OverridableStringUnion<
      ComponentVariantKey,
      FabPropsVariantStyleOverrides
    >;
  }
}
