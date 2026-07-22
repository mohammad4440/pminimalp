"use client";

import {
  createSimplePaletteValueFilter,
  memoTheme,
  OverridableStringUnion,
} from "@/UI/material/utils";
import { Components } from "../../components";
import { ComponentColorKey, Theme } from "../../theme";
import { pxToRem } from "@/UI/utils/font";
import { menuItemClasses } from "@mui/material/MenuItem";
import componentVariantStyles from "../../componentVariantStyles";

export const muiMenuItemCustomization: Components<Theme>["MuiMenuItem"] = {
  defaultProps: {
    color: "standard",
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      const spacing = (theme.vars || theme).spacing;

      return {
        minHeight: "auto",
        lineHeight: (22 / 14).toFixed(5),
        letterSpacing: 0,
        fontSize: pxToRem(14),
        padding: `calc(0.75 * ${spacing}) ${spacing}`,
        borderRadius: 6,

        "&:not(:last-of-type)": {
          marginBottom: 4,
        },

        variants: [
          ...Object.entries(theme.palette).filter(
            createSimplePaletteValueFilter() as () => boolean,
          ),
          ["default"],
          ["standard"],
        ].map(([color]) => ({
          props: { color },
          style: {
            [`&.${menuItemClasses.selected}`]: {
              fontWeight: theme.typography.fontWeightSemiBold,
              ...componentVariantStyles(color, "soft", {
                backgroundColorOnHover: "soft",
              })(theme),

              [`&.${menuItemClasses.focusVisible}`]: {
                backgroundColor:
                  "color-mix(in srgb, currentColor 12%, transparent)",
              },
            },
          },
        })),
      };
    }),
  },
};

export interface MenuItemPropsColorOverrides {}
declare module "@mui/material/MenuItem" {
  interface MenuItemOwnProps {
    /**
     * The color of the component.
     * It supports both default and custom theme colors.
     *
     * The color applied to the selected item.
     * @default 'standard'
     */
    color?: OverridableStringUnion<
      ComponentColorKey,
      MenuItemPropsColorOverrides
    >;
  }
}
