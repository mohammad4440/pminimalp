"use client";

import { Components } from "../../components";
import {
  getPaginationItemUtilityClass,
  paginationItemClasses,
} from "@mui/material/PaginationItem";
import {
  ComponentColorClasses,
  ComponentColorKey,
  ComponentVariantClasses,
  ComponentVariantKey,
  setComponentColorClasses,
  setComponentVariantClasses,
  Theme,
} from "../../theme";
import { createSimplePaletteValueFilter, memoTheme } from "@/UI/material/utils";
import {
  paginationItemColorAndVariantStyles,
  paginationItemVariants,
} from "./styles";

setComponentColorClasses(
  paginationItemClasses,
  getPaginationItemUtilityClass,
  true,
);
setComponentVariantClasses(
  paginationItemClasses,
  getPaginationItemUtilityClass,
  false,
  paginationItemVariants,
);

export const muiPaginationItemCustomization: Components<Theme>["MuiPaginationItem"] =
  {
    defaultProps: {
      color: "standard",
    },
    styleOverrides: {
      root: memoTheme(({ theme }) => {
        const palette = (theme.vars || theme).palette;
        const variantStyles = paginationItemVariants.flatMap((variant) => {
          const themePaletteColors = [
            ...Object.entries(theme.palette).filter(
              createSimplePaletteValueFilter() as () => boolean,
            ),
            ["default"],
            ["standard"],
          ];

          return themePaletteColors.map(([color]) => ({
            props: { color, variant },
            style: {
              [`&.${paginationItemClasses.selected}`]:
                paginationItemColorAndVariantStyles(color)[variant](theme),
            },
          }));
        });

        return {
          color: palette.grey[700],
          fontWeight: theme.typography.fontWeightSemiBold,

          ...theme.applyStyles("dark", {
            color: palette.grey[300],
          }),

          variants: [
            {
              props: {
                variant: "outlined",
              },
              style: {
                borderColor: palette.shared.inputOutlined,
              },
            },
            {
              props: {
                shape: "rounded",
              },
              style: {
                borderRadius: (theme.vars || theme).shape.borderRadius,
              },
            },
            ...variantStyles,
            {
              props: {
                disabled: true,
              },
              style: {
                [`&.${paginationItemClasses.selected}.${paginationItemClasses.disabled}`]:
                  {
                    color: palette.action.disabled,
                    backgroundColor: palette.action.disabledBackground,
                  },
              },
            },
          ],
        };
      }),
    },
  };

export type PaginationItemOverrideColors = Record<ComponentColorKey, true>;
export type PaginationItemOverrideVariants = Record<
  Exclude<ComponentVariantKey, "filled" | "waterSoft">,
  true
>;
export type PaginationItemOverrideClassesVariants = Omit<
  ComponentVariantClasses<true>,
  "filled" | "waterSoft"
>;

declare module "@mui/material/PaginationItem" {
  interface PaginationItemPropsColorOverrides
    extends PaginationItemOverrideColors {}
  interface PaginationItemPropsVariantOverrides
    extends PaginationItemOverrideVariants {}
  interface PaginationItemClasses
    extends ComponentColorClasses<true>,
      PaginationItemOverrideClassesVariants {}
}
