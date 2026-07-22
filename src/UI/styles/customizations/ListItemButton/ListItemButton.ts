"use client";

import {
  createSimplePaletteValueFilter,
  memoTheme,
  OverridableStringUnion,
} from "@/UI/material/utils";
import { Components } from "../../components";
import { ComponentColorKey, Theme } from "../../theme";
import componentVariantStyles from "../../componentVariantStyles";
import { listItemButtonClasses } from "@mui/material/ListItemButton";

export const muiListItemButtonCustomization: Components<Theme>["MuiListItemButton"] =
  {
    defaultProps: {
      color: "standard",
    },
    styleOverrides: {
      root: memoTheme(({ theme }) => {
        const palette = (theme.vars || theme).palette;

        return {
          alignItems: "center",
          color: palette.grey[900],
          fontWeight: theme.typography.fontWeightSemiBold,
          fontFamily: theme.typography.fontFamily,

          ...theme.applyStyles("dark", {
            color: palette.common.white,
          }),

          variants: [
            ...Object.entries(theme.palette).filter(
              createSimplePaletteValueFilter() as () => boolean,
            ),
            ["default"],
            ["standard"],
          ].map((color) => ({
            props: { color },
            style: {
              [`&.${listItemButtonClasses.selected}`]: componentVariantStyles(
                color,
                "waterSoft",
                {
                  backgroundColorOnHover: "light",
                },
              )(theme),
            },
          })),
        };
      }),
    },
  };

export interface ListItemButtonPropsColorOverrides {}
declare module "@mui/material/ListItemButton" {
  interface ListItemButtonOwnProps {
    /**
     * The color of the component.
     * It supports both default and custom theme colors.
     *
     * The color applied to the selected item.
     * @default 'standard'
     */
    color?: OverridableStringUnion<
      ComponentColorKey,
      ListItemButtonPropsColorOverrides
    >;
  }
}
